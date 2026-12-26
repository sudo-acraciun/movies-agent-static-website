// Shared schema.org entity nodes.
//
// Every page used to emit its own anonymous Organization (and the app entity
// lived only on the homepage). Search engines and AI answer engines merge
// nodes that share an @id across a site, so defining the app, the organization
// and the website ONCE here, each with a stable @id, is what lets a small brand
// build a single Knowledge Graph entity instead of a scatter of look-alikes.
// This is the on-site half of the entity signal; the off-site half is sameAs.
//
// Same rules as site.ts and comparisons.ts: only claims true of the shipped
// build, and never Review or aggregateRating, which with no real reviews reads
// as spam a parser can catch.

import { SITE, type Faq } from './site';

/**
 * The two dates a content page states in its Article node and its
 * article:published_time / article:modified_time tags. ISO YYYY-MM-DD.
 * `published` is the day the page first went live; `modified` is its last
 * real content change, bumped by hand in the same edit (not for a new link or
 * a layout change). The sitemap's lastmod is read from it (astro.config.mjs).
 */
export type PageDates = { published: string; modified: string };

// sameAs is the corroboration a Knowledge Graph node is built from: it tells an
// engine that the Play listing, the directory pages, the Wikidata item and the
// social profiles all describe ONE thing. Only pages we control or have
// verified live belong here; a dead or wrong URL teaches the wrong entity,
// which is worse than teaching nothing.
//
// The store URLs are the bare listings, not SITE.playUrl: the referrer parameter
// attributes installs, and an identity claim should point at the canonical page
// rather than a tracked variant of it.
export const SAME_AS = [
  'https://play.google.com/store/apps/details?id=com.moviesagent.app',
  'https://apps.apple.com/app/id6805131346',
  'https://theresanaiforthat.com/ai/i-like-movies/',
  'https://alternativeto.net/software/i-like-movies/',
  'https://www.saashub.com/ilikemovies-app',
  'https://tools.launchllama.co/products/i-like-movies',
  'https://www.wikidata.org/wiki/Q141150329',
  'https://x.com/ilikemoviesapp',
  'https://www.tiktok.com/@ilikemoviesapp',
  'https://www.instagram.com/ilikemoviesapp',
  'https://www.youtube.com/@ilikemoviesapp',
  'https://www.facebook.com/profile.php?id=61593335430358',
  'https://www.reddit.com/r/ilikemoviesapp/',
];

// Stable entity identifiers. Fragment ids on the canonical origin, so the URI
// is global and byte-identical on every page that references the node, which is
// the property that lets an engine merge them.
export const ENTITY_IDS = {
  app: `${SITE.url}/#app`,
  org: `${SITE.url}/#org`,
  website: `${SITE.url}/#website`,
} as const;

const LOGO = new URL('/icon-512.png', SITE.url).href;

// The one Organization node, referenced by @id everywhere else. Carries the
// full sameAs and a logo, so any single page corroborates the entity on its own.
export const organizationNode = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ENTITY_IDS.org,
  name: SITE.name,
  url: SITE.url,
  logo: LOGO,
  description:
    'I Like Movies makes a free movie and TV app for iPhone and Android, with an assistant that recommends from your own taste and watch groups for deciding what to watch together.',
  email: SITE.supportEmail,
  address: {
    '@type': 'PostalAddress',
    addressCountry: SITE.operatorCountry,
  },
  sameAs: SAME_AS,
};

// A bare {@id} pointer to the Organization, for author/publisher fields that
// must resolve to the node above rather than mint a new anonymous one. A page
// that uses it also emits organizationNode, so the pointer has a target.
export const organizationRef = { '@id': ENTITY_IDS.org };

/** The person who builds the app and signs the blog posts. */
export const makerNode = { '@type': 'Person', name: 'Alexandru Craciun' };

// The one MobileApplication node. MobileApplication rather than the broader
// SoftwareApplication because the product is a phone app and the subtype says
// so directly. This full node is emitted on the homepage.
export const mobileApplicationNode = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  '@id': ENTITY_IDS.app,
  name: SITE.name,
  applicationCategory: 'EntertainmentApplication',
  applicationSubCategory: 'Movie and TV recommendations and deciding what to watch together',
  operatingSystem: 'Android, iOS',
  url: SITE.url,
  downloadUrl: [SITE.playUrl, SITE.appStoreUrl],
  installUrl: [SITE.playUrl, SITE.appStoreUrl],
  description: SITE.definition,
  inLanguage: 'en',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock',
  },
  featureList: [
    'AI movie and TV recommendations generated from your own ratings',
    'AI chat assistant for recommendations in plain language',
    'Follow friends and see their taste',
    'Watch groups with a group chat and shared lists',
    'Streaming availability by country',
    'Browse the best films and series on your streaming services',
    'Shows which streaming services have the most of your watchlist',
    'Three picks for the weekend every Friday',
    'A Reel of every month you watched',
    'Badges and monthly quests',
    'Films now in cinemas in your country',
    'Browse films and series by country of origin',
    'Mark the films and series you own',
    'TV episode level progress tracking',
    'Viewing statistics by genre and country of origin',
    'Import from Letterboxd, IMDb, Trakt and TV Time',
  ],
  author: makerNode,
  publisher: organizationRef,
  sameAs: SAME_AS,
};

// A compact MobileApplication node for pages OTHER than the homepage: the same
// @id as the full node, so an engine merges the two, without repeating the
// feature list on every page. Emitting it on the /vs pages puts the app entity
// directly on the exact pages that surface for non-brand comparison queries.
export const appStubNode = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  '@id': ENTITY_IDS.app,
  name: SITE.name,
  applicationCategory: 'EntertainmentApplication',
  operatingSystem: 'Android, iOS',
  url: SITE.url,
};

// A bare {@id} pointer to the app, for an Article's `about` field.
export const appRef = { '@id': ENTITY_IDS.app };

// The WebSite node, publisher resolved to the shared Organization by @id.
export const webSiteNode = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': ENTITY_IDS.website,
  name: SITE.name,
  url: SITE.url,
  description: SITE.definition,
  publisher: organizationRef,
};

// The WebSite for an Article's `isPartOf` field. The full node is only on the
// homepage, so this carries a type, name and address of its own.
export const webSiteRef = { '@type': 'WebSite', '@id': ENTITY_IDS.website, name: SITE.name, url: SITE.url };

export type Crumb = { label: string; href?: string };

// Builds a BreadcrumbList node from an ordered trail. The last crumb is the
// current page and carries no href. One source feeds both the visible
// breadcrumb nav and this structured-data node (see ArticleLayout), so the two
// cannot drift apart.
export function breadcrumbList(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: new URL(item.href, SITE.url).href } : {}),
    })),
  };
}

type Article = {
  path: string;
  headline: string;
  description: string;
  dates: PageDates;
  image?: string;
  /** Left out: the page is by I Like Movies itself. */
  author?: typeof makerNode;
  /** The page is about the app; it must also emit appStubNode. */
  aboutApp?: boolean;
};

/** The Article node of a content page. The page must also emit organizationNode. */
export function articleNode({ path, headline, description, dates, image, author, aboutApp }: Article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    datePublished: dates.published,
    dateModified: dates.modified,
    ...(image ? { image } : {}),
    author: author ?? organizationRef,
    publisher: organizationRef,
    ...(aboutApp ? { about: appRef, isPartOf: webSiteRef } : {}),
    mainEntityOfPage: new URL(path, SITE.url).href,
  };
}

/** The films or series a page lists, in the page's order. `ranked` only when that order is a ranking. */
export function filmListNode(
  name: string,
  films: readonly { title: string; year: number }[],
  { ranked = false }: { ranked?: boolean } = {},
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    ...(ranked ? { itemListOrder: 'https://schema.org/ItemListOrderAscending' } : {}),
    numberOfItems: films.length,
    itemListElement: films.map((film, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${film.title} (${film.year})`,
    })),
  };
}

/** The questions of a page, from the same array the page shows them from. */
export function faqNode(faqs: readonly Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a.join(' ') },
    })),
  };
}
