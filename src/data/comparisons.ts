// Copy for the /vs/ comparison pages and the blocks they share.
//
// Same contract as site.ts: one source of truth, because every FAQ here is
// rendered twice, once as visible <details> markup and once inside FAQPage
// JSON-LD, and the two copies must never drift apart.
//
// Editorial rules specific to comparison content, on top of the site-wide
// copy rules (no em dashes, only claims true of the shipped build):
//
//   - The developer-conflict disclosure renders at the top of every page,
//     before any claim. In the GEO baseline, roundups where a developer
//     ranked their own product first were flagged and discounted by the
//     models reading them. A page that wins every row earns the same
//     discount, so these pages do not try to win every row.
//   - Every page has a "where <competitor> is better" section rendered with
//     the same visual weight as everything else, not greyed down.
//   - JSON-LD is Article + FAQPage only. Never Review or aggregateRating:
//     a developer scoring his own product is a lie a parser can read.
//   - Competitor claims stay factual and generous. A hostile framing gets
//     quoted just as readily as a helpful one, and reads worse.

import { SITE } from './site';
import type { PageDates } from './schema';

export type Faq = { q: string; a: string[] };

export type TableRow = {
  feature: string;
  /** What I Like Movies does. Plain statement, "Yes"/"No" allowed. */
  ilm: string;
  /** What the competitor does. Same register, no loaded phrasing. */
  other: string;
};

export type Point = { title: string; body: string };

export type Comparison = PageDates & {
  /** URL segment under /vs/. */
  slug: string;
  competitor: string;
  /** <title> tag. */
  title: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  /** Where the competitor is the better choice. Equal visual weight. */
  betterThere: Point[];
  /** What is genuinely different here, not "what we do better". */
  differences: Point[];
  table: TableRow[];
  /** How an existing library moves across, or plainly that it cannot. */
  migration: string[];
  /** The file from there that /film-taste-card draws a picture from. */
  tasteCardFile?: string;
  verdict: string[];
  faqs: Faq[];
  /** Optional link to a guide on the same subject, rendered at the foot of the page. */
  related?: { href: string; label: string };
};

// Rendered on every comparison page and both guides, after the opening paragraph
// and before any claim about our own app.
export const DISCLOSURE =
  'This page is written by the developer of I Like Movies. A comparison written by one side is not neutral, so it names where the other app is the better choice and does not score anything.';

// Shared across all comparison pages. Saying plainly what the app does not
// do is what makes the rest of the page believable, and it heads off the
// worst outcome a comparison page can produce: a disappointed install.
export const NOT_DO: string[] = [
  'There is no automatic tracking. Nothing scrobbles from a media server, a browser or a streaming app; you mark things watched yourself.',
  'There are no public reviews. Notes go to your friends or stay just for you, and there is no feed of strangers to read.',
  'There is no web app. The library lives on the server, but you reach it from the phone app.',
  'There is no offline mode. The app needs an internet connection.',
  'Imports read four kinds of export: a Letterboxd .zip, an IMDb .csv, a Trakt .zip and a TV Time export saved before that service closed. There is no importer for Simkl exports, and an import is a one-time copy, not a sync.',
];

export const COMPARISONS: Comparison[] = [
  {
    slug: 'letterboxd',
    published: '2026-08-18',
    modified: '2027-01-02',
    related: { href: '/from-letterboxd', label: 'moving from Letterboxd, what your export holds and where it can go' },
    competitor: 'Letterboxd',
    title: 'Letterboxd alternative: I Like Movies vs Letterboxd',
    metaDescription:
      'A Letterboxd alternative for films and TV: I Like Movies, free with no ads, on iPhone and Android. Letterboxd is still better for reviews and community.',
    h1: 'I Like Movies vs Letterboxd',
    intro: [
      'Letterboxd is the social network for film lovers. It is where film culture happens online: reviews, lists, diaries, and the pleasure of reading what someone sharper than you thought of the film you just finished.',
      'I Like Movies is a different kind of app. It is built for deciding what to watch tonight and keeping the record afterwards, for films and TV together, privately, and in a watch group with your partner, family or friends. This page lays out where each one fits.',
    ],
    betterThere: [
      {
        title: 'The community',
        body: 'Letterboxd has the largest film community on the internet. If you want your reviews read, want to follow critics and friends, or discover films through other people’s lists, nothing else comes close. I Like Movies has friends you follow and watch groups you decide with, not a public town square.',
      },
      {
        title: 'Reviews and film writing',
        body: 'Writing and reading reviews is the product on Letterboxd, and the culture around it is genuinely good. Here, notes go to your friends or stay just for you, and there is no public review at all.',
      },
      {
        title: 'A web app',
        body: 'Letterboxd also runs in the browser. I Like Movies is a phone app for iPhone and Android; there is no web version.',
      },
      {
        title: 'Years of diary culture',
        body: 'The Letterboxd diary, the year-in-review stats and the list ecosystem have had a decade to mature. A younger app does not have that depth of ritual around it.',
      },
    ],
    differences: [
      {
        title: 'TV is in the same library',
        body: 'Letterboxd tracks films. I Like Movies tracks films and TV series in one library, down to individual episodes, and can tell a series that has ended from one between seasons.',
      },
      {
        title: 'Friends, not strangers',
        body: 'Ratings and notes reach the friends you follow and nobody else, and any note can stay just for you. Nothing you write is published, and there is no audience to perform for. Some people find that freeing; some people are on Letterboxd precisely for the audience.',
      },
      {
        title: 'Watch groups for the people you watch with',
        body: 'Make a watch group with your partner, family or friends: a group chat and lists everyone in it can edit, starting with Watch next, plus assistant picks for the whole group.',
      },
      {
        title: 'An AI assistant you can ask in plain language',
        body: 'Ask for something short and funny for a Tuesday, or the film with the submarine and the cook, and it answers with real titles, filtered against what you have already seen and what streams in your country.',
      },
      {
        title: 'Streaming availability up front',
        body: 'Every title shows which services carry it in your country. Deciding and finding out you can actually watch it are the same step.',
      },
    ],
    table: [
      { feature: 'Platforms', ilm: 'iPhone, Android', other: 'iOS, Android, web' },
      { feature: 'TV and episode tracking', ilm: 'Yes, per episode', other: 'No, films only' },
      { feature: 'Public reviews', ilm: 'No, notes go to friends or stay private', other: 'Yes, the core of the app' },
      { feature: 'Community and lists culture', ilm: 'Friends and watch groups', other: 'The largest film community online' },
      { feature: 'Watch groups (chat and shared lists)', ilm: 'Yes', other: 'No, lists to publish or share' },
      { feature: 'AI recommendations', ilm: 'Yes, from your own ratings', other: 'No' },
      { feature: 'Streaming availability', ilm: 'Yes, per country', other: 'Yes, on film pages' },
      { feature: 'Import', ilm: 'Letterboxd, IMDb, Trakt and TV Time exports', other: 'Letterboxd is the source here' },
      { feature: 'Price', ilm: 'Free, no ads', other: 'Free with ads; Pro and Patron tiers' },
    ],
    migration: [
      'Moving is direct: request your data export from Letterboxd, which arrives as a .zip file, and upload it in I Like Movies under Imports. Ratings, watched films and your watchlist come across together.',
      'Nothing is sent back to Letterboxd and your account there is untouched, so trying the app costs nothing but the upload.',
    ],
    tasteCardFile: 'The Letterboxd .zip',
    verdict: [
      'If film reviews and the community around them are why you track films, stay on Letterboxd. It is the best at that, and this page will not pretend otherwise.',
      'If you want films and TV in one private library, lists you share with your watch group, and help deciding what to watch tonight, that is the problem I Like Movies is built for, and the Letterboxd import means you do not start from zero.',
    ],
    faqs: [
      {
        q: 'Can I import my Letterboxd history into I Like Movies?',
        a: [
          'Yes. Request a data export from Letterboxd, which arrives as a .zip file, then upload that file in the app under Imports. Ratings, watched films and your watchlist are read from the export and matched against the film database.',
        ],
      },
      {
        q: 'Does Letterboxd track TV shows?',
        a: [
          'Not as a tracker. Letterboxd is built for films; some limited series can be logged there, as one title, without episodes. I Like Movies tracks films and TV in one library, at episode level.',
        ],
      },
      {
        q: 'Is I Like Movies a social network like Letterboxd?',
        a: [
          'Not in the same sense. You can follow friends and see what they watch and rate, but there are no public reviews and no feed of strangers. Letterboxd is a public community; I Like Movies is closer to a private library with friends attached.',
        ],
      },
      {
        q: 'Is I Like Movies free?',
        a: [
          'Yes, free with no advertising. Letterboxd is also free to use, with ads, and sells Pro and Patron subscriptions that remove ads and add statistics.',
        ],
      },
    ],
  },
  {
    slug: 'trakt',
    published: '2026-08-18',
    modified: '2027-01-02',
    related: { href: '/from-tv-time', label: 'TV Time alternatives after the shutdown' },
    competitor: 'Trakt',
    title: 'Trakt alternative: I Like Movies vs Trakt',
    metaDescription:
      'A Trakt alternative with nothing to set up: I Like Movies, free with no ads, for films and TV. Trakt is still better for automatic tracking.',
    h1: 'I Like Movies vs Trakt',
    intro: [
      'Trakt is the tracking backbone of the home-media world. It records what you watch automatically from media servers and players, and a whole ecosystem of apps is built on top of it.',
      'I Like Movies is a phone app with no setup, aimed at the moment before you press play rather than the record of having pressed it. Which one fits depends almost entirely on how you watch.',
    ],
    betterThere: [
      {
        title: 'Automatic tracking',
        body: 'This is the reason Trakt exists. Plex, Kodi, Infuse and a long list of players scrobble to it, so your history writes itself. I Like Movies has no scrobbling at all; you mark things watched yourself. If you run a media server, Trakt is the right tool and this page will save you the install.',
      },
      {
        title: 'The ecosystem',
        body: 'Trakt’s API powers dozens of third-party apps, and your Trakt account follows you across all of them. I Like Movies is one app, not a platform.',
      },
      {
        title: 'Cross-platform reach',
        body: 'Trakt has a full web app and clients on effectively everything. I Like Movies is a phone app for iPhone and Android.',
      },
      {
        title: 'Depth of history features',
        body: 'Years of check-ins, comments, lists and VIP statistics. A mature product with a decade of accumulated features for people who love the record itself.',
      },
    ],
    differences: [
      {
        title: 'Nothing to set up',
        body: 'No media server, no connections, no player integrations. Install the app, upload your Trakt export (or a Letterboxd, IMDb or TV Time one) if you have a history to bring, and it works.',
      },
      {
        title: 'Built for deciding, not just recording',
        body: 'AI collections rebuilt monthly from your own ratings, an assistant you can ask in plain language, and streaming availability per country. Trakt has personal recommendations and Up Next as well, but its heart is the record; this app spends most of its weight on what you watch next.',
      },
      {
        title: 'Watch groups for the people you watch with',
        body: "Make a watch group with your partner, family or friends: a group chat and lists everyone in it can edit, starting with Watch next, plus assistant picks for the whole group. Trakt accounts are personal; the owner of a list can add collaborators to it.",
      },
      {
        title: 'No ads at any tier',
        body: 'I Like Movies has no advertising. Trakt is free with ads and sells VIP to remove them and unlock extras.',
      },
    ],
    table: [
      { feature: 'Platforms', ilm: 'iPhone, Android', other: 'Web, iOS, Android, many third-party apps' },
      { feature: 'Automatic scrobbling', ilm: 'No', other: 'Yes, from media servers and players' },
      { feature: 'TV and episode tracking', ilm: 'Yes, per episode', other: 'Yes, per episode' },
      { feature: 'AI recommendations', ilm: 'Yes, from your own ratings', other: 'Personalized recommendations' },
      { feature: 'Watch groups (chat and shared lists)', ilm: 'Yes', other: 'Lists with collaborators' },
      { feature: 'Streaming availability', ilm: 'Yes, per country', other: 'Yes' },
      { feature: 'Third-party app ecosystem', ilm: 'No', other: 'Yes, a large one' },
      { feature: 'Import', ilm: 'Letterboxd, IMDb, Trakt and TV Time exports', other: 'Several importers' },
      { feature: 'Price', ilm: 'Free, no ads', other: 'Free with ads; VIP subscription' },
    ],
    migration: [
      'Moving is direct: export your data from Trakt (Settings, then Data, then Export now), which downloads a .zip file, and upload it in I Like Movies under Imports. Ratings, watched films, the episodes you have watched, your watchlist and your custom lists come across together, and you see what was found before anything is added.',
      'Season and episode ratings are not imported, and a film or episode watched more than once counts once, at its latest watch. It is a one-time copy rather than a sync: nothing is sent back to Trakt, your account there is untouched, and the whole import can be undone within a day.',
    ],
    tasteCardFile: 'The Trakt .zip',
    verdict: [
      'If your watching flows through Plex, Kodi or anything that scrobbles, stay on Trakt. Manual tracking after years of automatic tracking feels like a downgrade because it is one.',
      'If you watch on streaming apps, track by hand anyway, and want the deciding half of the problem solved on your phone, with your watch group on one list, I Like Movies is built for exactly that.',
    ],
    faqs: [
      {
        q: 'Can I import my Trakt history into I Like Movies?',
        a: [
          'Yes. Export your data from Trakt (Settings, then Data, then Export now), which downloads a .zip file, then upload that file in the app under Imports. Ratings, watched films, your episode history, your watchlist and your custom lists are read from the export and matched against the film and TV database.',
          'Season and episode ratings are not imported, and the import is a one-time copy: it does not keep syncing with Trakt afterwards.',
        ],
      },
      {
        q: 'Does I Like Movies scrobble from Plex or Kodi?',
        a: [
          'No. There is no automatic tracking of any kind. You mark films and episodes watched yourself. If scrobbling is essential to you, Trakt is the better choice.',
        ],
      },
      {
        q: 'Does I Like Movies track episodes like Trakt does?',
        a: [
          'Yes. TV series are tracked at episode level, with season progress, and the app distinguishes a series that has ended from one between seasons.',
        ],
      },
      {
        q: 'Is I Like Movies free?',
        a: [
          'Yes, free with no advertising. Trakt is free with ads and offers a VIP subscription that removes them and adds features.',
        ],
      },
    ],
  },
  {
    slug: 'simkl',
    published: '2026-08-18',
    modified: '2027-01-02',
    related: { href: '/from-tv-time', label: 'TV Time alternatives after the shutdown' },
    competitor: 'Simkl',
    title: 'Simkl alternative: I Like Movies vs Simkl',
    metaDescription:
      'A Simkl alternative for films and TV: I Like Movies, free with no ads, on iPhone and Android. Simkl is still better for anime and automatic tracking.',
    h1: 'I Like Movies vs Simkl',
    intro: [
      'Simkl tracks TV, anime and films across the web and mobile, with browser extensions that can record what you watch on streaming sites automatically. It is especially strong for anime.',
      'I Like Movies is a phone-first app for films and TV, built around deciding what to watch next, alone or together in a watch group. The overlap is real, and so are the differences.',
    ],
    betterThere: [
      {
        title: 'Anime as a first-class citizen',
        body: 'Simkl treats anime as its own medium, with the season structures, statuses and community that anime tracking needs. I Like Movies carries anime as ordinary TV series and films, which works, but an anime-first tracker it is not.',
      },
      {
        title: 'Automatic tracking',
        body: 'Simkl’s browser extensions can log what you watch on streaming sites by themselves. I Like Movies has no automatic tracking; you mark things watched yourself.',
      },
      {
        title: 'A web app',
        body: 'Simkl works in a browser on any machine. I Like Movies is a phone app only.',
      },
      {
        title: 'Import breadth',
        body: 'Simkl imports from a long list of other services. I Like Movies reads exports from Letterboxd, IMDb, Trakt and TV Time, and nothing else.',
      },
    ],
    differences: [
      {
        title: 'Built for the decision',
        body: 'AI collections rebuilt monthly from your own ratings, an assistant you can ask in plain language, and streaming availability per country, all pointed at the question of what to watch tonight.',
      },
      {
        title: 'Watch groups for the people you watch with',
        body: "Make a watch group with your partner, family or friends: a group chat and lists everyone in it can edit, starting with Watch next, so nobody has to remember whose list the film is on.",
      },
      {
        title: 'Friends, not strangers',
        body: 'Ratings and notes go to the friends you follow, and any note can stay just for you. Strangers see nothing.',
      },
      {
        title: 'No ads',
        body: 'No advertising at any point. Simkl is free with ads and premium tiers.',
      },
    ],
    table: [
      { feature: 'Platforms', ilm: 'iPhone, Android', other: 'Web, iOS, Android' },
      { feature: 'Anime-specific tracking', ilm: 'As ordinary TV and films', other: 'Yes, first-class' },
      { feature: 'Automatic tracking', ilm: 'No', other: 'Yes, via browser extensions' },
      { feature: 'TV and episode tracking', ilm: 'Yes, per episode', other: 'Yes, per episode' },
      { feature: 'AI recommendations', ilm: 'Yes, from your own ratings', other: 'From your history, for paying members' },
      { feature: 'Watch groups (chat and shared lists)', ilm: 'Yes', other: 'Collaborative lists for VIP members' },
      { feature: 'Streaming availability', ilm: 'Yes, per country', other: 'Yes' },
      { feature: 'Import', ilm: 'Letterboxd, IMDb, Trakt and TV Time exports', other: 'Many sources' },
      { feature: 'Price', ilm: 'Free, no ads', other: 'Free with ads; premium tiers' },
    ],
    migration: [
      'There is no Simkl import. Imports read Letterboxd, IMDb, Trakt and TV Time exports, so a Simkl library starts fresh here. If your history also lives on Letterboxd, IMDb or Trakt, importing from there carries it across; otherwise TV progress is set as you go, and marking a season watched takes a tap.',
    ],
    verdict: [
      'If anime is a big part of what you watch, or you want your streaming automatically logged from a browser, Simkl is the better fit and you should use it.',
      'If your watching is films and TV on a phone, you want help deciding what is next, and the people you live with should share one list instead of three, that is what I Like Movies is for.',
    ],
    faqs: [
      {
        q: 'What is Simkl?',
        a: [
          'Simkl is a free service for tracking TV, anime and films, with browser extensions that can log what you watch on streaming sites automatically. It is especially popular for anime, and runs on the web and on phones.',
        ],
      },
      {
        q: 'Is Simkl safe?',
        a: [
          'Yes. Simkl is a long-running, legitimate tracking service, and using it is safe in the ordinary sense. It is free with ads and sells premium tiers.',
          'I Like Movies is a separate app with no ads. Which one fits depends on whether you want anime-first tracking and browser auto-logging, or a private films-and-TV library with watch groups for deciding together.',
        ],
      },
      {
        q: 'Can I import my Simkl history into I Like Movies?',
        a: [
          'No. Imports read Letterboxd, IMDb, Trakt and TV Time exports only. A Simkl library starts fresh here, though history that also exists on Letterboxd, IMDb or Trakt can come across from those exports.',
        ],
      },
      {
        q: 'Does I Like Movies track anime?',
        a: [
          'Yes, as ordinary TV series and films, at episode level. What it does not have is anime-specific structure: no separate anime lists, statuses or seasonal charts. If anime tracking is the main event, Simkl or a dedicated anime tracker serves it better.',
        ],
      },
      {
        q: 'Does I Like Movies track automatically like Simkl extensions do?',
        a: [
          'No. There is no automatic tracking. You mark films and episodes watched yourself, and marking a whole season takes a tap.',
        ],
      },
      {
        q: 'Is I Like Movies free?',
        a: [
          'Yes, free with no advertising. Simkl is free with ads and sells premium tiers.',
        ],
      },
    ],
  },
  {
    slug: 'imdb',
    published: '2026-08-26',
    modified: '2027-01-02',
    competitor: 'IMDb',
    title: 'IMDb alternative: I Like Movies vs IMDb',
    metaDescription:
      'An IMDb alternative for tracking what you watch: I Like Movies, free with no ads, reads your IMDb export. IMDb is still better for looking things up.',
    h1: 'I Like Movies vs IMDb',
    intro: [
      'IMDb is the reference. It is where the internet looks up who directed what, and its rating is the closest thing film culture has to a universal score. It also carries a watchlist, lists and a watch history only you can see, which is why people reasonably ask whether it can be their tracker too.',
      'I Like Movies is a tracker first: built for deciding what to watch tonight and keeping the record afterwards. The honest framing is that these two are different tools that overlap on the watchlist and the watch history, and this page lays out the overlap.',
    ],
    betterThere: [
      {
        title: 'The database itself',
        body: 'Nothing rivals IMDb as a reference: full cast and crew back to the silent era, trivia, goofs, quotes, technical specs, box office. I Like Movies shows the cast and crew that matter for choosing a film; IMDb is where you settle an argument about a gaffer in 1974.',
      },
      {
        title: 'The rating everyone recognises',
        body: 'An IMDb score is quotable shorthand backed by one of the largest vote bases on the internet. Ratings in I Like Movies are for you and your friends, not a public reference number.',
      },
      {
        title: 'Everywhere, including the web',
        body: 'IMDb runs on the web as well as iOS and Android, with an account that is probably older than some of your devices. I Like Movies is a phone app for iPhone and Android, with no web version.',
      },
      {
        title: 'Industry depth',
        body: 'Release calendars, production status, and IMDbPro underneath for people who work in film. None of that exists here, and none of it will.',
      },
    ],
    differences: [
      {
        title: 'Built for tracking, not looking up',
        body: 'IMDb has a button to mark a film or a show as watched, and a rating puts it on your watch history too. I Like Movies is built around that record: films and TV in one library, every series followed episode by episode, with how far you are in a season, and a show that has ended told from one between seasons.',
      },
      {
        title: 'Watch groups for the people you watch with',
        body: 'Make a watch group with your partner, family or friends: a group chat and lists everyone in it can edit, starting with Watch next, plus assistant picks for the whole group. An IMDb watchlist belongs to one account.',
      },
      {
        title: 'Recommendations from your own taste',
        body: 'Monthly collections are generated from your ratings, and an assistant answers plain-language requests, filtered against what you have seen. IMDb has Top picks, drawn from your ratings and watchlist and from people with similar taste; here you can also ask for a film in your own words, alone or for a watch group.',
      },
      {
        title: 'Streaming availability for your country',
        body: 'Every title shows which services carry it where you live. IMDb shows availability too, strongest for the US and tilted toward Amazon; here it is resolved per country as a core feature.',
      },
      {
        title: 'No ads',
        body: 'IMDb is ad-supported nearly everywhere you look. I Like Movies has no advertising at all.',
      },
    ],
    table: [
      { feature: 'What it is', ilm: 'A tracking app', other: 'A reference database' },
      { feature: 'Platforms', ilm: 'iPhone, Android', other: 'Web, iOS, Android' },
      { feature: 'Watched history', ilm: 'Yes, films and TV', other: 'Yes, films and shows' },
      { feature: 'TV episode progress', ilm: 'Yes, per episode', other: 'Episodes can be rated and checked in' },
      { feature: 'Cast, crew and trivia depth', ilm: 'Enough to choose a film', other: 'The deepest there is' },
      { feature: 'Watch groups (chat and shared lists)', ilm: 'Yes', other: 'Lists you can share by link' },
      { feature: 'AI recommendations', ilm: 'Yes, from your own ratings, plus an assistant', other: 'Top picks, from your ratings and watchlist' },
      { feature: 'Export and import', ilm: 'Imports IMDb .csv, plus Letterboxd, Trakt and TV Time exports', other: 'Exports ratings and lists as .csv' },
      { feature: 'Price', ilm: 'Free, no ads', other: 'Free with ads' },
    ],
    migration: [
      'This is the smoothest migration on the site: export your ratings or your watchlist from IMDb as a .csv file and upload it in I Like Movies under Imports. The app works out on its own whether the file is a watchlist or a custom list, and ratings come across with the titles.',
      'Your IMDb account is untouched, and there is no reason to close it: IMDb as a reference next to a tracker is a perfectly good pairing.',
    ],
    tasteCardFile: 'The IMDb ratings .csv',
    verdict: [
      'Keep IMDb. That is not a concession, it is the point: as a reference it has no substitute, and nothing here tries to replace it.',
      'The question is only what tracks your watching. If your IMDb ratings have been standing in for a tracker, the .csv import brings them over in a few taps, and around them come episode progress, watch groups with shared lists, an assistant you can ask, and no ads.',
    ],
    faqs: [
      {
        q: 'Can I import my IMDb ratings and watchlist into I Like Movies?',
        a: [
          'Yes. Export your ratings or a list from IMDb as a .csv file and upload it in the app under Imports. The app detects on its own whether the file is a watchlist or a custom list, and your scores are preserved.',
        ],
      },
      {
        q: 'Does IMDb track TV episodes?',
        a: [
          'In part. You can rate single episodes on IMDb and check in to them, and you can mark a show as watched. Its help pages say nothing about progress through a season. I Like Movies keeps that per episode: what you have seen, what is next, and a whole season marked as watched in a tap.',
        ],
      },
      {
        q: 'Is IMDb still worth using alongside a tracker?',
        a: [
          'Yes, and this page recommends exactly that. IMDb is the best reference database in existence; a tracker answers a different question. Look things up there, keep your watching record here.',
        ],
      },
      {
        q: 'Is I Like Movies free?',
        a: [
          'Yes, free with no advertising. IMDb is also free, supported by ads, with IMDbPro as a paid tier for industry professionals.',
        ],
      },
    ],
  },
  {
    slug: 'serializd',
    published: '2026-08-26',
    modified: '2027-01-02',
    related: { href: '/from-tv-time', label: 'TV Time alternatives after the shutdown' },
    competitor: 'Serializd',
    title: 'Serializd alternative: I Like Movies vs Serializd',
    metaDescription:
      'A Serializd alternative for TV and films together: I Like Movies, free with no ads, on iPhone and Android. Serializd is still better for public TV reviews.',
    h1: 'I Like Movies vs Serializd',
    intro: [
      'Serializd is Letterboxd for TV: a place to log shows, seasons and single episodes, write reviews, and read what a community of TV watchers thought. Since TV Time closed, it is where much of that culture moved.',
      'I Like Movies tracks TV too, but privately and alongside films, with watch groups for deciding together. The two apps overlap on logging and part ways on everything social, and this page lays the split out honestly.',
    ],
    betterThere: [
      {
        title: 'TV reviews and the community',
        body: 'Reviews are the product on Serializd: per episode, per season, per show, in public, with a community that reads and responds. I Like Movies has notes for your friends, or just for you, and no public reviews at all. If you want your take on a finale read by strangers who care, Serializd is the place built for that.',
      },
      {
        title: 'TV-first culture',
        body: 'Serializd is made by and for people whose main medium is television, and the whole product reflects it, down to a next-episode tracker, release alerts and statistics for series alone. TV in I Like Movies shares one library with films rather than owning the app.',
      },
      {
        title: 'Reach',
        body: 'Serializd runs on the web as well as on phones, so your logging is wherever a browser is. I Like Movies is a phone app for iPhone and Android, and has no web app.',
      },
    ],
    differences: [
      {
        title: 'Films and TV in one library',
        body: 'Both apps track series to the episode and tell you what is next. Serializd does it for television only; I Like Movies keeps films and TV series in a single library with one watched history and one watchlist.',
      },
      {
        title: 'Friends, not strangers',
        body: 'Ratings and notes reach your friends and nobody else, and any note can stay just for you; nothing is published. On Serializd, writing for the room is the point.',
      },
      {
        title: 'Watch groups for the people you watch with',
        body: "Make a watch group with your partner, family or friends: a group chat and lists everyone in it can edit, starting with Watch next, plus assistant picks for the whole group. Serializd accounts are individual.",
      },
      {
        title: 'Deciding, not just logging',
        body: 'Monthly collections generated from your own ratings, an assistant that answers plain language, and streaming availability per country: the app leans toward the moment before you press play.',
      },
    ],
    table: [
      { feature: 'Films', ilm: 'Yes, same library as TV', other: 'No, TV only' },
      { feature: 'TV episode progress', ilm: 'Yes, per episode', other: 'Yes, per episode' },
      { feature: 'Public reviews', ilm: 'No, notes go to friends or stay private', other: 'Yes, the core of the app' },
      { feature: 'Community', ilm: 'Friends and watch groups', other: 'The TV-review community' },
      { feature: 'Platforms', ilm: 'iPhone, Android', other: 'Web, iOS, Android' },
      { feature: 'Watch groups (chat and shared lists)', ilm: 'Yes', other: 'Public lists and discussions' },
      { feature: 'AI recommendations', ilm: 'Yes, from your own ratings', other: 'None listed' },
      { feature: 'Streaming availability', ilm: 'Yes, per country', other: 'None listed' },
      { feature: 'Price', ilm: 'Free, no ads', other: 'Free to use, optional supporter plans' },
    ],
    migration: [
      'There is no Serializd import: I Like Movies reads Letterboxd, IMDb, Trakt and TV Time exports, and a Serializd export is none of them. A TV library starts fresh here, unless your shows are also on Trakt or in a TV Time export you saved.',
      'Rebuilding is smaller than it sounds: mark the current season of the shows you are actually mid-way through, which for most people is under ten, and let the back catalogue fill in as rewatches touch it.',
    ],
    verdict: [
      'If writing and reading TV reviews is why you log shows, use Serializd. It is the best home that culture has, and an app whose notes stay among friends is not a substitute for it.',
      'If you want your TV progress next to your films, shared with friends and your watch groups, never with strangers, and pointed at what to watch next, that is what I Like Movies is built for, and the two philosophies are different enough that choosing is easy.',
    ],
    faqs: [
      {
        q: 'Can I import my Serializd history into I Like Movies?',
        a: [
          'No. Imports read Letterboxd, IMDb, Trakt and TV Time exports only, and a Serializd export is none of them. Series progress is set as you go, and marking a whole season watched takes a tap.',
        ],
      },
      {
        q: 'Does Serializd track movies?',
        a: [
          'No. Serializd is built for television. I Like Movies keeps films and TV series in one library with a single watched history and watchlist.',
        ],
      },
      {
        q: 'Which is better after TV Time shut down?',
        a: [
          'It depends on what you used TV Time for. If it was the community and the reviews, Serializd continues that culture best, and it keeps your place in a series too. If you want your episodes next to your films, and watch groups to decide with, that is I Like Movies. Both read a TV Time export.',
        ],
      },
      {
        q: 'Is I Like Movies free?',
        a: [
          'Yes, free with no advertising. Serializd is free to use as well.',
        ],
      },
    ],
  },
  {
    slug: 'maimovie',
    published: '2026-08-31',
    modified: '2027-01-02',
    competitor: 'Maimovie',
    title: 'Maimovie alternative: I Like Movies vs Maimovie',
    metaDescription:
      'A Maimovie alternative that keeps your history: I Like Movies, free with no ads, tracks films and TV. Maimovie is still better as a pure film finder.',
    h1: 'I Like Movies vs Maimovie',
    intro: [
      'Maimovie is an AI finder for films and TV. You describe what you are in the mood for, and its AI, built on a large set of mood and theme prompts, comes back with titles and where they stream. It is discovery first, and good at it.',
      'I Like Movies does discovery too, but around a library you keep: a watched history for films and TV together, tracked to the episode, with watch groups for deciding together. The overlap is the recommendation; the difference is everything that happens after you pick.',
    ],
    betterThere: [
      {
        title: 'Mood and prompt search',
        body: 'Maimovie is built around a large library of AI prompts for searching by mood, theme and context, and that breadth of ready-made angles is its core strength. I Like Movies has an assistant you ask in your own words, which is a different shape of the same idea rather than a bigger version of it.',
      },
      {
        title: 'A pure finder',
        body: 'If all you want is a fast answer to "give me something to watch tonight" without keeping a library, Maimovie is pointed straight at that. I Like Movies is built for people who also want to keep the record afterwards.',
      },
    ],
    differences: [
      {
        title: 'A library you keep, not just a search',
        body: 'I Like Movies records what you have watched, films and TV in one library, tracked to the episode, and tells a series that has ended from one between seasons. Maimovie points you at a title; its store page describes search and recommendations, and no watched history.',
      },
      {
        title: 'Recommendations from your own ratings',
        body: 'Discover collections are rebuilt monthly from your ratings, your most-watched genre and the director or actor you return to, and the assistant filters against what you have already seen. The more you rate, the more the suggestions are yours rather than the catalogue’s.',
      },
      {
        title: 'Watch groups for the people you watch with',
        body: 'Make a watch group with your partner, family or friends: a group chat and lists everyone in it can edit, starting with Watch next, plus assistant picks for the whole group. Maimovie is a personal finder.',
      },
      {
        title: 'Bring your history with you',
        body: 'A Letterboxd, IMDb, Trakt or TV Time export imports your ratings and watchlist directly, so a library built over years is not left behind.',
      },
      {
        title: 'No ads',
        body: 'I Like Movies has no advertising and no sponsored rows. The recommendations answer to you.',
      },
    ],
    table: [
      { feature: 'What it is', ilm: 'A library you keep', other: 'An AI finder' },
      { feature: 'Platforms', ilm: 'iPhone, Android', other: 'iOS, Android' },
      { feature: 'Watched history', ilm: 'Yes, films and TV', other: 'Discovery focused' },
      { feature: 'TV and episode tracking', ilm: 'Yes, per episode', other: 'Not the focus' },
      { feature: 'AI recommendations', ilm: 'From your own ratings and history', other: 'Yes, prompt and mood based' },
      { feature: 'Watch groups (chat and shared lists)', ilm: 'Yes', other: 'No, personal' },
      { feature: 'Streaming availability', ilm: 'Yes, per country', other: 'Yes, across many providers' },
      { feature: 'Import', ilm: 'Letterboxd, IMDb, Trakt and TV Time exports', other: 'Not a library to import' },
      { feature: 'Price', ilm: 'Free, no ads', other: 'Free, with a paid plan for its AI writer' },
    ],
    migration: [
      'There is no Maimovie import, and usually little to move: Maimovie is a finder rather than a library, so there is normally no watched history or ratings export to bring across.',
      'If your ratings live on Letterboxd, IMDb or Trakt, or in a TV Time export you saved, import those and the library fills in at once; otherwise it builds up as you rate what you watch.',
    ],
    verdict: [
      'If you want a fast AI finder on iPhone or Android and do not need to keep a library, Maimovie does that well and this page will not pretend otherwise.',
      'If you want the deciding half and the keeping half in one place, films and TV tracked to the episode, with watch groups for deciding together, that is the problem I Like Movies is built for.',
    ],
    faqs: [
      {
        q: 'What is Maimovie?',
        a: [
          'Maimovie is an AI-powered movie and TV finder for iOS and Android that recommends titles from mood and theme prompts and shows where they stream. It is built around discovery rather than keeping a personal library.',
        ],
      },
      {
        q: 'Can I import my Maimovie history into I Like Movies?',
        a: [
          'There is usually nothing to import: Maimovie is a finder rather than a tracker, its store page lists no watched history and no export, and there is no Maimovie import path. If your ratings live on Letterboxd, IMDb or Trakt, or in a TV Time export you saved, import those instead.',
        ],
      },
      {
        q: 'Does I Like Movies recommend films with AI like Maimovie?',
        a: [
          'Yes, in two ways. Monthly Discover collections are generated from your own ratings, and an assistant answers plain-language requests filtered against what you have already seen. The difference is that the suggestions are drawn from your own history, not from prompts alone.',
        ],
      },
      {
        q: 'Is I Like Movies free?',
        a: [
          'Yes, free with no advertising. Maimovie is free to use as well, with a paid plan for unlimited use of its AI writer.',
        ],
      },
    ],
  },
  {
    slug: 'moviebase',
    published: '2026-09-08',
    modified: '2027-01-02',
    competitor: 'Moviebase',
    title: 'Moviebase alternative: I Like Movies vs Moviebase',
    metaDescription:
      'A Moviebase alternative for deciding together: I Like Movies, free with no ads, on iPhone and Android. Moviebase is still better for Trakt sync and stats.',
    h1: 'I Like Movies vs Moviebase',
    intro: [
      'Moviebase is an established tracker for films and TV, on iPhone and Android, built on TMDB data with a release calendar, statistics and two-way Trakt sync. It presents itself as the app that keeps your history after TV Time closed, and it does that well.',
      'I Like Movies is a phone app aimed at the moment before you press play as much as the record afterwards, for films and TV together, privately, with watch groups for deciding together. The two overlap on tracking and part ways on sync, ads and who the library belongs to. This page lays the split out.',
    ],
    betterThere: [
      {
        title: 'Two-way Trakt sync and the ecosystem',
        body: 'Moviebase syncs your watched history, ratings and watchlists with Trakt in both directions, so your progress is backed up and follows you across every Trakt-connected app. I Like Movies has no Trakt sync and no scrobbling; the library lives on its own server and stays there. If a Trakt account is the spine of how you track, Moviebase fits into it and this page will save you the switch.',
      },
      {
        title: 'Wider imports',
        body: 'Moviebase can pull a history in from TV Time, Trakt, Letterboxd and IMDb directly, and from SeriesGuide, Showly and Hobi through Trakt. I Like Movies reads an export file from the same four services and nothing else, as a one-time copy, so a library kept anywhere but those four starts fresh here.',
      },
      {
        title: 'Deeper statistics',
        body: 'Moviebase breaks down how much you have watched, the genres and networks you favour and the time you have spent, with years of features built around the record itself. Statistics in I Like Movies are lighter; the app spends its weight on deciding what is next rather than charting what is done.',
      },
    ],
    differences: [
      {
        title: 'Watch groups for the people you watch with',
        body: 'Make a watch group with your partner, family or friends: a group chat and lists everyone in it can edit, starting with Watch next, plus assistant picks for the whole group. On Moviebase you can share a list as a public link; the library itself is one person’s.',
      },
      {
        title: 'Recommendations from your own ratings',
        body: 'Discover collections are rebuilt monthly from your ratings, your most-watched genre and the director or actor you return to, and an assistant answers plain-language requests filtered against what you have already seen. Moviebase also suggests titles from your watch history and ratings; here you can ask for one in your own words, alone or for a watch group.',
      },
      {
        title: 'Built for the decision, not only the record',
        body: 'Streaming availability per country sits on every title, so deciding and finding out you can actually watch it are the same step. The app leans toward what to watch tonight, with the history kept alongside rather than as the main event.',
      },
      {
        title: 'No ads at any tier',
        body: 'I Like Movies has no advertising and nothing to upgrade away. Moviebase is free with ads and sells a premium upgrade whose headline is removing them.',
      },
    ],
    table: [
      { feature: 'Platforms', ilm: 'iPhone, Android', other: 'iOS, Android' },
      { feature: 'TV and episode tracking', ilm: 'Yes, per episode', other: 'Yes, per episode' },
      { feature: 'Two-way Trakt sync', ilm: 'No', other: 'Yes' },
      { feature: 'Watch statistics', ilm: 'Yes, lighter', other: 'Yes, detailed' },
      { feature: 'Watch groups (chat and shared lists)', ilm: 'Yes', other: 'Lists you can share by link' },
      { feature: 'AI recommendations', ilm: 'Yes, from your own ratings', other: 'Suggestions from your history and ratings' },
      { feature: 'Streaming availability', ilm: 'Yes, per country', other: 'Yes' },
      { feature: 'Import', ilm: 'Letterboxd, IMDb, Trakt and TV Time exports', other: 'TV Time, Trakt, Letterboxd, IMDb' },
      { feature: 'Price', ilm: 'Free, no ads', other: 'Free with ads; premium upgrade' },
    ],
    migration: [
      'There is no direct Moviebase import, but a Moviebase library synced to Trakt can come across through Trakt: export your data there (Settings, then Data, then Export now) and upload that .zip under Imports. Ratings, watched films, your episode history, your watchlist and your custom lists come with it. Without Trakt sync, ratings that also live on Letterboxd or IMDb come across from those exports; otherwise TV progress is set as you go, and marking a season watched takes a tap.',
    ],
    verdict: [
      'If you want your history synced through Trakt across other apps, imports from wherever you kept it, or the deeper statistics of a mature product, Moviebase is the better fit and this page will not pretend otherwise.',
      'If you want films and TV in one private library, watch groups for deciding together, recommendations built from your own ratings, streaming availability per country and no ads at any point, that is the problem I Like Movies is built for.',
    ],
    faqs: [
      {
        q: 'What is Moviebase?',
        a: [
          'Moviebase is a movie and TV tracker for iOS and Android, built on TMDB data, with episode tracking, statistics, a release calendar and two-way Trakt sync. It is free with ads and sells a premium upgrade that removes them.',
        ],
      },
      {
        q: 'Can I import my Moviebase history into I Like Movies?',
        a: [
          'Not directly, but a Moviebase library synced to Trakt can come across through a Trakt export.',
          'Imports read Letterboxd, IMDb, Trakt and TV Time exports, so the route is through Trakt: export your data there (Settings, then Data, then Export now) and upload that .zip in the app under Imports. Ratings, watched films, your episode history, your watchlist and your custom lists come with it. Without Trakt sync, ratings that also live on Letterboxd or IMDb can come from those exports; otherwise the library builds up as you use the app.',
        ],
      },
      {
        q: 'Does I Like Movies sync with Trakt like Moviebase?',
        a: [
          'No. There is no Trakt sync and no scrobbling of any kind. The library lives on the app’s own server, and you mark films and episodes watched yourself. If a Trakt account is central to how you track, Moviebase is the better choice.',
        ],
      },
      {
        q: 'Does I Like Movies track TV episodes like Moviebase?',
        a: [
          'Yes. TV series are tracked at episode level, with season progress, and the app tells a series that has ended from one between seasons. Marking a whole season watched takes a tap.',
        ],
      },
      {
        q: 'Is I Like Movies free?',
        a: [
          'Yes, free with no advertising and nothing to upgrade. Moviebase is free with ads and sells a premium upgrade that removes them and unlocks extras.',
        ],
      },
    ],
  },
  {
    slug: 'justwatch',
    published: '2026-09-08',
    modified: '2027-01-02',
    competitor: 'JustWatch',
    title: 'JustWatch alternative: I Like Movies vs JustWatch',
    metaDescription:
      'A JustWatch alternative built around your own library: I Like Movies, free with no ads. JustWatch is still better for prices, and it runs on your TV.',
    h1: 'I Like Movies vs JustWatch',
    intro: [
      'JustWatch calls itself The Streaming Guide, and that is exactly what it is. It is a where-to-watch search engine with a watchlist attached, on the web, on your phone and on the TV in your living room, across more than a hundred countries. You search a film or show, it tells you where it streams, rents or buys, filtered down to the services you actually pay for, and it can alert you to price drops and new releases. It can also follow a show for you: you mark the episodes and seasons you have seen, and it tells you when new ones come out.',
      'I Like Movies is a phone app built around the library you keep: films and TV together, with your ratings, notes and statistics, shared with friends rather than strangers, and with watch groups for deciding together. The two overlap on the watchlist, on ticking off episodes and on the where-to-watch line under a title, and part ways on most of the rest. This page lays the split out.',
    ],
    betterThere: [
      {
        title: 'Everywhere, including the TV',
        body: 'JustWatch runs on the web and on living-room TV, Fire TV, Samsung, LG, Apple TV and Xbox, as well as iPhone and Android. I Like Movies is a phone app for iPhone and Android. When you want to check where something streams from the TV you are sitting in front of, JustWatch is there and we are not.',
      },
      {
        title: 'Broader where-to-watch data',
        body: 'Finding availability is JustWatch’s whole job, and it does it across thousands of providers in more than a hundred countries, with a filter for only the services you subscribe to. That is wider coverage than the streaming line we show on each title, which is a helpful add-on rather than the main event.',
      },
      {
        title: 'Prices and deals',
        body: 'JustWatch tracks rent and buy prices and runs a daily Price Drops feed, and it can tell you when a watchlisted title lands on a service you already have. I Like Movies shows where a title streams in your country, but it does not track prices or run a deals feed.',
      },
      {
        title: 'Nothing to sign up for',
        body: 'JustWatch is free, and you can look up where to watch something without making an account, so a quick where can I stream this tonight is instant. I Like Movies asks you to sign in because it keeps your library, ratings and history for you.',
      },
    ],
    differences: [
      {
        title: 'A library, not only a list',
        body: 'JustWatch lets you follow a show, mark its episodes and seasons as seen, and moves it to your Seen list once the show has ended and you have seen it all. In I Like Movies that record is the centre of the app: ratings, notes, rewatches, watch time and statistics, and a series that has ended is told from one that is waiting between seasons.',
      },
      {
        title: 'Films and TV in one library',
        body: 'Films and shows sit in one place, with one watched history and one watchlist, each show tracked episode by episode. JustWatch is a finder first: its list is there so that you can find the title again and hear when it arrives.',
      },
      {
        title: 'Watch groups for the people you watch with',
        body: 'Make a watch group with your partner, family or friends: a group chat and lists everyone in it can edit, starting with Watch next, plus assistant picks for the whole group. On JustWatch you can share a custom list with friends and family; the watchlist belongs to one account.',
      },
      {
        title: 'Friends, not strangers',
        body: 'Your ratings and notes reach the friends you follow and nobody else, there are no public reviews, and no feed of strangers. JustWatch shows outside ratings, from IMDb and on the web from Rotten Tomatoes, to help you decide.',
      },
      {
        title: 'Recommendations from your own ratings',
        body: 'Each month I Like Movies rebuilds Discover collections from your ratings, your most-watched genre and a director or actor you keep returning to, and you can ask an assistant in plain language for something to watch, filtered against what you have already seen. JustWatch shows what is new and what is popular on each service.',
      },
    ],
    table: [
      { feature: 'Platforms', ilm: 'iPhone, Android, phone only', other: 'Web, iOS, Android, TV (Fire TV, Samsung, LG, Apple TV, Xbox)' },
      { feature: 'Price', ilm: 'Free, no ads', other: 'Free with ads; optional Pro removes ads' },
      { feature: 'Watched history', ilm: 'Yes, films and TV', other: 'Seen marks and a Seen list' },
      { feature: 'Per-episode tracking', ilm: 'Yes', other: 'Yes, episodes and seasons marked as seen' },
      { feature: 'Ratings and notes', ilm: 'Yes, for friends or just you', other: 'Shows ratings from IMDb and others' },
      { feature: 'Watch groups (chat and shared lists)', ilm: 'Yes', other: 'Lists you can share' },
      { feature: 'Streaming availability', ilm: 'Per country, on every title', other: 'Core product, thousands of providers, 100+ countries' },
      { feature: 'Prices and deals', ilm: 'No', other: 'Yes, rent/buy prices and daily Price Drops' },
      { feature: 'AI recommendations', ilm: 'Yes, from your ratings, plus an assistant', other: 'New and popular titles by service' },
      { feature: 'Imports', ilm: 'Letterboxd, IMDb, Trakt and TV Time exports', other: 'None listed' },
    ],
    migration: [
      'There is no JustWatch import. I Like Movies reads exports from Letterboxd, IMDb, Trakt and TV Time, so a JustWatch list starts fresh here; marking a whole season as watched takes a tap.',
      'If your history happens to live on Letterboxd, IMDb or Trakt, or in a TV Time export you saved, that is the part you can bring in, from that service’s export file, and nothing else. Anything that is only on JustWatch you would add here as you go.',
    ],
    verdict: [
      'If the question you keep asking is where can I watch this tonight, JustWatch is the better tool and this page will not pretend otherwise. It reaches the web and the TV in your living room, not just your phone, it covers more providers in more countries than any tracker’s built-in availability line, and it tells you when a title lands on a service you have or drops in price. As a where-to-watch finder it is hard to beat.',
      'I Like Movies is for the other half of the habit, the library of what you watched and what you thought of it. Films and TV in one library, tracked per episode, seen by friends rather than strangers, with watch groups for deciding together and monthly recommendations rebuilt from your own ratings and an assistant you can ask in plain language. The two are not really rivals, plenty of people keep a finder and a tracker side by side. It is on iPhone and Android.',
    ],
    faqs: [
      {
        q: 'What is JustWatch?',
        a: [
          'JustWatch is a streaming-availability search engine with a watchlist attached, which it calls The Streaming Guide. It works on the web, on iPhone and Android, and on living-room TV, in more than a hundred countries. You search a title and it shows where to stream, rent or buy it, filtered to the services you subscribe to, with price-drop and new-release alerts. It is a where-to-watch finder first, and it can also keep track of the episodes of a show you follow.',
        ],
      },
      {
        q: 'Does JustWatch track what I have watched?',
        a: [
          'Yes, for shows. You follow a show, mark the episodes or seasons you have seen, and it moves to your Seen list once the show has ended and you have seen it all. If you want that record with your own ratings, notes, rewatches and statistics, for films and TV in one library, that is what I Like Movies does.',
        ],
      },
      {
        q: 'Is I Like Movies a JustWatch alternative?',
        a: [
          'Partly. Both show where to stream a title in your country. Beyond that they do different jobs. I Like Movies is a private tracker with watch groups and recommendations built from your own ratings. JustWatch is a where-to-watch finder with the broadest availability data and a deals feed. Plenty of people use both.',
        ],
      },
      {
        q: 'Can I import my JustWatch list?',
        a: [
          'No. I Like Movies imports only Letterboxd, IMDb, Trakt and TV Time exports. Your library starts fresh here, and you add titles as you go.',
        ],
      },
      {
        q: 'Which one shows where to stream a film?',
        a: [
          'Both. Every title in I Like Movies shows streaming availability for your country. JustWatch does this across more providers and more countries, and it adds rent and buy prices with a daily deals feed, so for pure availability it goes deeper.',
        ],
      },
      {
        q: 'Is I Like Movies free?',
        a: [
          'Yes, it is free with no ads and nothing to upgrade. JustWatch is also free to use, supported by ads, with an optional Pro purchase that removes them.',
        ],
      },
    ],
  },
  {
    slug: 'matinee',
    published: '2026-09-08',
    modified: '2026-12-28',
    competitor: 'Matinee',
    title: 'Matinee alternative: I Like Movies vs Matinee',
    metaDescription:
      'A Matinee alternative for films and TV: I Like Movies, free with no ads, with watch groups. Matinee is still better across Apple devices.',
    h1: 'I Like Movies vs Matinee',
    intro: [
      'Matinee is a movie and TV tracker for iPhone and Android, with a film diary, half-star ratings, a social feed of what your friends are watching, and streaming availability across more than 30 services. Its headline is discovery: a natural-language search, an assistant you can ask for picks, and a daily suggestion, plus a Movie Night mode where friends swipe a shared deck together. An optional Pro tier removes the ads and adds Tonight Mode and unlimited Movie Night sessions. It does that well.',
      'I Like Movies is a phone app for films and TV together, kept privately, with watch groups for deciding together. It is free with no ads, and it leans on the moment before you press play as much as the record after. The two overlap on tracking and part ways on ads, on who sees your ratings, and on who the library belongs to. This page lays the split out.',
    ],
    betterThere: [
      {
        title: 'Across the Apple ecosystem',
        body: 'Matinee is on iPhone and iPad, and it also runs on Mac and Apple Vision. I Like Movies is a phone app for iPhone and Android, so if you want a tracker on your Mac or iPad, Matinee reaches devices we do not.',
      },
      {
        title: 'Discovery you ask in plain words',
        body: 'Matinee leads with discovery. You search in plain language, ask its assistant for a pick, and it surfaces a suggestion each day, with a Watchlist Optimizer that surfaces the best thing to watch next. Pro adds Tonight Mode, a mood-based deck to swipe, and the whole finder is clean and polished.',
      },
      {
        title: 'Filter by the services you pay for',
        body: 'Matinee shows streaming availability across Netflix, Max, Disney+, Prime Video and more than 30 other services, and it lets you filter your watchlist and recommendations down to the ones you subscribe to. We show where a title streams in your country on the title itself, but we do not filter your lists by subscription the way Matinee does.',
      },
      {
        title: 'A public, social feed',
        body: 'Matinee is built to be social, closer to a Letterboxd for TV. You follow friends, watch a real-time feed of what they are seeing, and share public reviews and half-star ratings. If a shared, public film life is the point for you, Matinee is made for it and this app is not.',
      },
    ],
    differences: [
      {
        title: 'Watch groups for the people you watch with',
        body: 'Make a watch group with your partner, family or friends: a group chat and lists everyone in it can edit, starting with Watch next, plus assistant picks for the whole group. Matinee’s Movie Night is a session: invite friends, swipe a shared deck built for the group and land a match, with unlimited sessions and up to 10 friends on Pro.',
      },
      {
        title: 'Recommendations from your own taste',
        body: 'Every month I Like Movies rebuilds Discover collections from your ratings, your most-watched genre and a director or actor you keep returning to, and you can ask an assistant in plain words, filtered against what you have already seen. Matinee’s picks are strong too, but they blend in other users and your friends’ activity, where ours stay on your taste alone.',
      },
      {
        title: 'Free, with no ads and nothing to upgrade',
        body: 'I Like Movies is free, with no ads and no paid tier. Matinee is free to download with ads, and keeps Tonight Mode and unlimited Movie Night behind a Pro subscription. Nothing here is gated or interrupted.',
      },
      {
        title: 'Films and TV in one library',
        body: 'Films and series live in the same library, tracked to the episode, and the app tells a show that has ended apart from one that is only between seasons. Matinee tracks episodes too, so the small difference here is how an ended and a mid-season series read at a glance.',
      },
    ],
    table: [
      { feature: 'Platforms', ilm: 'iPhone, Android', other: 'iOS and Android, also iPad, Mac, Apple Vision' },
      { feature: 'Films and TV', ilm: 'One library, tracked per episode', other: 'Both, tracked per episode' },
      { feature: 'Watch groups (chat and shared lists)', ilm: 'Yes', other: 'Movie Night: friends swipe a shared deck (unlimited with Pro)' },
      { feature: 'Privacy', ilm: 'Friends only, no public reviews', other: 'Social feed, public reviews' },
      { feature: 'Recommendations', ilm: 'Monthly Discover from your ratings, plus an assistant you ask', other: 'AI recommendations, blends your taste with friends' },
      { feature: 'Streaming availability', ilm: 'Per country, on every title', other: '30+ services, filter by your subscriptions' },
      { feature: 'Ratings', ilm: 'Ratings and notes for friends, not the public', other: 'Half-star public ratings' },
      { feature: 'Imports', ilm: 'Letterboxd, IMDb, Trakt and TV Time exports', other: 'None listed' },
      { feature: 'Price', ilm: 'Free, no ads', other: 'Free with ads, optional Pro subscription' },
    ],
    migration: [
      'Matinee keeps your diary inside its own account, and I Like Movies imports only Letterboxd, IMDb, Trakt and TV Time exports, so there is no direct Matinee import. Your Matinee history would start fresh here.',
      'If you also log films on Letterboxd or Trakt, keep a list on IMDb, or have a TV Time export from before it closed, bring that file in, and your ratings and watched marks land in one place. Otherwise you rebuild by adding titles as you go.',
    ],
    verdict: [
      'If your priority is a social feed and an assistant that finds things to watch, or a tracker across the Apple ecosystem, Matinee is the better fit and this page will not pretend otherwise. It is live, actively updated, and it has put real work into discovery and streaming availability.',
      'If you want watch groups for deciding together, want your ratings seen by friends rather than the public, and want recommendations built from your own taste with no ads and nothing to upgrade, I Like Movies is built for that. Both track films and TV to the episode, so the real choice is who the library belongs to, and whether your film life is public or private.',
    ],
    faqs: [
      {
        q: 'What is Matinee?',
        a: [
          'Matinee is a movie and TV tracker for iPhone and Android, also on iPad, Mac and Apple Vision. It keeps a film diary, half-star ratings and a social feed of what your friends are watching, with streaming availability across more than 30 services. Its headline is discovery: a natural-language search, an assistant you can ask for picks, and a daily suggestion.',
        ],
      },
      {
        q: 'Is Matinee free?',
        a: [
          'Yes, it is a free download with ads. An optional Matinee Pro subscription removes the ads and adds Tonight Mode, unlimited Movie Night sessions with up to 10 friends, unlimited lists and more release alerts. The core logging, watchlist, social and streaming information are free.',
        ],
      },
      {
        q: 'Does Matinee track TV episodes?',
        a: [
          'Yes. You can mark individual episodes as watched, pick up where you left off, and rate seasons. I Like Movies also tracks TV to the episode, in the same library as your films, and it tells a series that has ended apart from one that is only between seasons.',
        ],
      },
      {
        q: 'Can I import my Matinee history into I Like Movies?',
        a: [
          'Not directly. I Like Movies imports Letterboxd, IMDb, Trakt and TV Time exports only, so a Matinee library starts fresh here. If you also keep a log on Letterboxd, IMDb or Trakt, export that file and bring it in.',
        ],
      },
      {
        q: 'Which should I choose?',
        a: [
          'Pick Matinee if you want a public social feed and a strong finder, or a tracker across the Apple ecosystem. Pick I Like Movies if you want watch groups for deciding together, want your ratings seen by friends rather than the public, and want no ads. Both track films and TV to the episode.',
        ],
      },
    ],
  },
  {
    slug: 'cronica',
    published: '2026-09-14',
    modified: '2027-01-02',
    competitor: 'Cronica',
    title: 'Cronica alternative: I Like Movies vs Cronica',
    metaDescription:
      'A Cronica alternative on iPhone and Android: I Like Movies, free with no ads, with watch groups. Cronica is still better across Apple devices.',
    h1: 'I Like Movies vs Cronica',
    intro: [
      'Cronica is a clean, open-source watchlist and tracker for the Apple ecosystem: films and TV on iPhone, iPad, Mac, Apple Watch, Apple TV and Vision Pro, synced through your own iCloud, with no account and no social layer. It is deliberately minimal, and good at that.',
      'I Like Movies is a phone app for iPhone and Android built around deciding what to watch as much as recording it, with recommendations, an assistant, and watch groups for deciding together. The two overlap on tracking and part ways on scope, sync and platform. This page lays the split out.',
    ],
    betterThere: [
      {
        title: 'Across every Apple device',
        body: 'Cronica runs on iPhone, iPad, Mac, Apple Watch, Apple TV and Vision Pro and syncs through iCloud. I Like Movies is a phone app for iPhone and Android. If your world is all Apple and you want your tracker on the Watch or the living-room TV, Cronica reaches devices we do not.',
      },
      {
        title: 'Open source and account-free',
        body: 'Cronica is open source and keeps your data in your own iCloud with no account to create and nothing on someone else’s server. I Like Movies keeps your library on its own server behind an account, which is what lets a watch group share lists and a chat. If you want no account and your data staying in iCloud, Cronica is built that way and this app is not.',
      },
      {
        title: 'Minimalist by design',
        body: 'Cronica is deliberately spare: a watchlist, episode tracking, release alerts and JustWatch streaming links, with no feed and nothing to tune. I Like Movies is a fuller app. If you want just the tracker and none of the rest, Cronica’s focus is the point.',
      },
    ],
    differences: [
      {
        title: 'Watch groups for the people you watch with',
        body: 'Make a watch group with your partner, family or friends: a group chat and lists everyone in it can edit, starting with Watch next, plus assistant picks for the whole group. Cronica is a personal tracker synced to your own iCloud, one library for one person.',
      },
      {
        title: 'Recommendations and an AI assistant',
        body: 'Discover collections are rebuilt monthly from your ratings, and an assistant answers plain-language requests filtered against what you have already seen. Cronica is a tracker and a watchlist first, with Up Next for the next episode; its store page lists no assistant to ask.',
      },
      {
        title: 'On Android as well, on one account',
        body: 'The same account works on iPhone and Android, so a watch group can mix iPhones and Android phones. Cronica is Apple-only, so a family with an Android phone in it cannot all be on it.',
      },
      {
        title: 'Imports your existing library',
        body: 'A Letterboxd, IMDb, Trakt or TV Time export imports your ratings and watchlist directly, so years of history come across. Cronica can sync with a Simkl or TMDB account instead, and takes single titles from a shared link.',
      },
    ],
    table: [
      { feature: 'Platforms', ilm: 'iPhone, Android', other: 'iPhone, iPad, Mac, Apple Watch, Apple TV, Vision Pro' },
      { feature: 'Films and TV in one library', ilm: 'Yes', other: 'Yes' },
      { feature: 'Episode-level tracking', ilm: 'Yes, per episode', other: 'Yes, per episode' },
      { feature: 'Watch groups (chat and shared lists)', ilm: 'Yes', other: 'No, personal via iCloud' },
      { feature: 'AI recommendations', ilm: 'Yes, from your own ratings', other: 'Not its focus' },
      { feature: 'Streaming availability', ilm: 'Yes, per country', other: 'Yes, via JustWatch' },
      { feature: 'Import', ilm: 'Letterboxd, IMDb, Trakt and TV Time exports', other: 'Syncs with Simkl or TMDB' },
      { feature: 'Price', ilm: 'Free, no ads', other: 'Free, open source' },
    ],
    migration: [
      'There is no Cronica import. Cronica keeps your library in your own iCloud, and I Like Movies reads Letterboxd, IMDb, Trakt and TV Time exports, so a Cronica library starts fresh here. If your ratings also live on Letterboxd, IMDb or Trakt, importing from there recovers most of it; otherwise progress is set as you go, and marking a season watched takes a tap.',
    ],
    verdict: [
      'If your world is entirely Apple and you want a minimal, open-source tracker on every device including the Watch and the TV, with your data in your own iCloud and no account, Cronica is the better fit and this page will not pretend otherwise.',
      'If you want films and TV in one library, watch groups for deciding together, recommendations built from your own ratings and an assistant you can ask, and the same account on Android as well as iPhone, that is what I Like Movies is built for.',
    ],
    faqs: [
      {
        q: 'Is there a Cronica alternative with recommendations?',
        a: [
          'I Like Movies covers the same tracking and adds recommendations from your own ratings and an assistant you can ask in plain language, on iPhone and Android. Cronica is a deliberately minimal tracker and watchlist. If you want suggestions built from your ratings, and something to ask, as well as the record, that is the difference.',
        ],
      },
      {
        q: 'Does Cronica sync across devices?',
        a: [
          'Yes, through iCloud across your Apple devices, including iPhone, iPad, Mac, Apple Watch, Apple TV and Vision Pro. I Like Movies syncs through your account instead, which works across iPhone and Android and is what lets a watch group share lists across both.',
        ],
      },
      {
        q: 'Can I import my Cronica library into I Like Movies?',
        a: [
          'There is no direct Cronica import. I Like Movies reads Letterboxd, IMDb, Trakt and TV Time exports only, so if your ratings also live on one of those, import from there; otherwise a Cronica library is rebuilt as you go, and marking a season watched takes a tap.',
        ],
      },
      {
        q: 'Is Cronica free?',
        a: [
          'Yes, Cronica is free and open source. I Like Movies is also free, with no ads and nothing to upgrade.',
        ],
      },
    ],
  },
  {
    slug: 'flick',
    published: '2026-09-14',
    modified: '2026-12-28',
    competitor: 'Flick',
    title: 'Flick alternative: I Like Movies vs Flick',
    metaDescription:
      'A Flick alternative for films and TV: I Like Movies, free with no ads, with watch groups. Flick is still better for playful ratings and visual reviews.',
    h1: 'I Like Movies vs Flick',
    intro: [
      'Flick, listed on the stores as Flick: What to Watch Tonight, is a movie and TV app on iPhone and Android that leads with picks for tonight: tell its Curator your mood and it suggests three titles, each with the reason it fits you. Around that sit a playful "this or that" rating that builds your all-time ranking, reviews you build with stills, clips and gifs, episode tracking, a Wrapped-style recap, and imports from Letterboxd in the app and from TV Time and IMDb on its website.',
      'I Like Movies is a phone app built around a private library and deciding what to watch, alone or in a watch group. The two overlap on rating and tracking, and part ways on whether your film life is public or private. This page lays the split out.',
    ],
    betterThere: [
      {
        title: 'A social, expressive rating experience',
        body: 'Flick is built to be shared: public reviews, real discussion, and rich reviews you assemble from stills, clips and gifs. I Like Movies shows ratings and notes to friends only, with following between friends, not a public feed. If posting your takes and reading other people’s is the point, Flick is made for it and this app is not.',
      },
      {
        title: 'The "this or that" rating game',
        body: 'Flick’s head-to-head rating turns scoring into something quick and playful, like filling out a bracket for your taste. I Like Movies uses ordinary star ratings. If the act of rating is meant to be fun in itself, Flick does that deliberately.',
      },
      {
        title: 'Three picks for tonight, with reasons',
        body: 'Flick’s Curator takes your mood and returns three titles for tonight, each with the reason it suits you and how fans of your favorites rated it, and it turns your ratings into short written taste cards. If you want an app to hand you a shortlist with its reasoning, that is now what Flick leads with.',
      },
    ],
    differences: [
      {
        title: 'Friends, not strangers',
        body: 'Ratings and notes reach your friends and nobody else, nothing is published, and there is no feed to perform for. Flick is built around a public, social profile, which is the opposite choice on purpose.',
      },
      {
        title: 'Films and TV in one library, tracked to the episode',
        body: 'I Like Movies tracks films and TV in one library down to the episode, with a watchlist, and it tells a series that has ended from one between seasons. Flick tracks episodes too, with a season heatmap, so the difference is how an ended and a between-seasons series read at a glance.',
      },
      {
        title: 'Watch groups for the people you watch with',
        body: 'Make a watch group with your partner, family or friends: a group chat and lists everyone in it can edit, starting with Watch next, plus assistant picks for the whole group. Flick profiles are individual.',
      },
      {
        title: 'An assistant and per-country streaming',
        body: 'Ask an assistant in plain language for something to watch, filtered against what you have already seen, and see where each title streams in your country. Flick’s Curator picks three titles for tonight from the mood you choose.',
      },
      {
        title: 'Imports Letterboxd, IMDb, Trakt and TV Time',
        body: 'Letterboxd, IMDb, Trakt and TV Time exports import your ratings and watchlist directly. Flick imports Letterboxd in the app, and TV Time and IMDb through its website; I Like Movies reads a Trakt export as well.',
      },
    ],
    table: [
      { feature: 'Platforms', ilm: 'iPhone, Android', other: 'iPhone, Android' },
      { feature: 'Public reviews and social feed', ilm: 'No, friends only', other: 'Yes, reviews with comments' },
      { feature: 'Films and TV, per-episode tracking', ilm: 'Yes, per episode', other: 'Both, with episode tracking' },
      { feature: 'Watch groups (chat and shared lists)', ilm: 'Yes', other: 'Lists you can share' },
      { feature: 'AI recommendations and assistant', ilm: 'Yes, from your own ratings', other: 'Three picks for tonight from your mood' },
      { feature: 'Streaming availability', ilm: 'Yes, per country', other: 'Where-to-watch links on your lists' },
      { feature: 'Import', ilm: 'Letterboxd, IMDb, Trakt and TV Time exports', other: 'Letterboxd; TV Time and IMDb on its website' },
      { feature: 'Price', ilm: 'Free, no ads', other: 'Free with in-app purchases' },
    ],
    migration: [
      'There is no Flick import. Imports read Letterboxd, IMDb, Trakt and TV Time exports, and a Flick export is none of them, so a Flick library starts fresh here. If your ratings also live on Letterboxd, IMDb or Trakt, importing from there carries them across; otherwise you rate as you go.',
    ],
    verdict: [
      'If you want an app that hands you three picks for tonight with its reasons, playful head-to-head rating and reviews built from stills and gifs, Flick is the better fit and this page will not pretend otherwise. It does those well.',
      'If you want a private library of films and TV tracked to the episode, watch groups for deciding together, an assistant and per-country streaming, that is what I Like Movies is built for. Both run on iPhone and Android, so the real choice is whether your film life is public or private.',
    ],
    faqs: [
      {
        q: 'What is the difference between Flick and I Like Movies?',
        a: [
          'Flick leads with picks for tonight from your mood, alongside a playful head-to-head rating system, reviews built from stills and gifs, and comments. I Like Movies is a private tracker: films and TV in one library down to the episode, ratings and notes seen by friends only, watch groups for deciding together, an assistant and per-country streaming. Both run on iPhone and Android.',
        ],
      },
      {
        q: 'Is Flick on Android?',
        a: [
          'Yes. Flick is on both iPhone and Android, and so is I Like Movies, so the choice between them is about what each is for rather than which phone you carry.',
        ],
      },
      {
        q: 'Can I import my Flick history into I Like Movies?',
        a: [
          'There is no direct Flick import. I Like Movies reads Letterboxd, IMDb, Trakt and TV Time exports, so if your ratings also live on one of those, import from there; otherwise a Flick library is rebuilt as you rate and mark things watched.',
        ],
      },
      {
        q: 'Is I Like Movies free?',
        a: [
          'Yes, free with no advertising and nothing to upgrade. Flick is free to download with in-app purchases.',
        ],
      },
    ],
  },
];

// Feeds getStaticPaths and the guides' cross-links.
export const COMPARISON_PATHS = COMPARISONS.map((c) => `/vs/${c.slug}`);

export { SITE };
