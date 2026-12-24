// The site's sections and every shared list of links: the navbar, the phone
// menu and the footer. One name per section, used everywhere a link or a
// breadcrumb points at it, so the same page never goes by two names.
//
// Rules: the navbar holds sections, never a single page. New content is linked
// from its section page, not from here. The one exception is SPOTLIGHT, one
// page at a time and always with a last day.

import { GUIDES } from './guides';
import { SITE } from './site';

/** `label` and `href`, the shape a breadcrumb takes (Crumb in schema.ts). */
export type NavLink = { label: string; href: string };

export const HOME: NavLink = { label: 'Home', href: '/' };

export const SECTIONS = {
  watchOrders: { label: 'Watch orders', href: '/watch-orders' },
  lists: { label: 'Film lists', href: '/list' },
  themes: { label: 'Weekly themes', href: '/themes' },
  apps: { label: 'Compare apps', href: '/best' },
  comparisons: { label: 'I Like Movies compared', href: '/vs' },
  guides: { label: 'All guides', href: '/guides' },
  blog: { label: 'Blog', href: '/blog' },
} satisfies Record<string, NavLink>;

const FEATURES: NavLink = { label: 'Features', href: '/#assistant' };
const FAQ: NavLink = { label: 'FAQ', href: '/#faq' };

export const NAVBAR: NavLink[] = [FEATURES, SECTIONS.watchOrders, SECTIONS.lists, SECTIONS.apps];
export const PHONE_MENU: NavLink[] = [...NAVBAR, FAQ];

/**
 * A page with a button of its own in the navbar for a while. Days are
 * inclusive and read when the site is built, so the button leaves with the
 * first publish after `until`. Up to `festiveUntil` it wears Christmas lights.
 */
export const SPOTLIGHT = {
  label: 'Film taste card',
  href: '/film-taste-card',
  until: '2027-01-31',
  festiveUntil: '2027-01-06',
};

export function spotlightOn(day: string): 'festive' | 'plain' | null {
  if (day > SPOTLIGHT.until) return null;
  return day <= SPOTLIGHT.festiveUntil ? 'festive' : 'plain';
}

/** The section a page belongs to, for the mark in the navbar. */
export function sectionOf(path: string): NavLink | null {
  if (path === '/watch-orders' || path.endsWith('-watch-order')) return SECTIONS.watchOrders;
  if (/^\/(list|themes|data)(\/|$)/.test(path)) return SECTIONS.lists;
  if (/^\/(best|vs)(\/|$)/.test(path) || GUIDES.some((g) => g.href === path)) return SECTIONS.apps;
  return null;
}

export type FooterLink = NavLink & { external?: boolean };

export const FOOTER_COLUMNS: { heading: string; links: FooterLink[] }[] = [
  {
    heading: 'Explore',
    links: [
      SECTIONS.watchOrders,
      SECTIONS.lists,
      SECTIONS.themes,
      { label: 'Film taste card', href: '/film-taste-card' },
      SECTIONS.guides,
    ],
  },
  {
    heading: 'Compare apps',
    links: [
      { label: 'Best apps by job', href: '/best' },
      SECTIONS.comparisons,
      { label: 'Moving from Letterboxd', href: '/from-letterboxd' },
      { label: 'After TV Time', href: '/from-tv-time' },
      { label: 'Switching apps', href: '/#switch' },
    ],
  },
  {
    heading: 'The app',
    links: [
      FEATURES,
      { label: 'For iPhone', href: '/iphone' },
      { label: "What's new", href: '/changelog' },
      FAQ,
      { label: 'Google Play', href: SITE.playUrl, external: true },
      ...(SITE.appStoreUrl ? [{ label: 'App Store', href: SITE.appStoreUrl, external: true }] : []),
    ],
  },
  {
    heading: 'About',
    links: [
      { label: 'Press', href: '/press' },
      SECTIONS.blog,
      { label: SITE.supportEmail, href: `mailto:${SITE.supportEmail}` },
      { label: 'Privacy policy', href: SITE.legal.privacy },
      { label: 'Terms of use', href: SITE.legal.terms },
      { label: 'Delete your account', href: SITE.legal.deleteAccount },
    ],
  },
];

/** A headline without the part after its colon, for cards and breadcrumbs. */
export const shortName = (h1: string) => h1.split(':')[0];
