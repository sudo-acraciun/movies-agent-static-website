// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFile } from 'node:fs/promises';
import { distFile, modifiedDate } from './scripts/pageContent.mjs';

// `site` is not cosmetic here: @astrojs/sitemap refuses to emit without it,
// and every canonical / Open Graph URL on the page is resolved against it.
// It must stay the apex domain the CNAME file points at, or the canonical
// tags will advertise a host that does not serve the page.
export default defineConfig({
  site: 'https://ilikemovies.app',
  // /share and /invite are the deep-link redirectors, for shared titles and
  // for friend / household invites: utility pages, noindex'd in their own
  // markup and excluded here so the sitemap only advertises pages meant to be
  // found. /open/<track> is the same kind of page: it opens one track in the
  // app. Matched on the whole path: a substring test would also drop
  // /best/shared-household-watchlist-apps.
  integrations: [
    sitemap({
      filter: (page) => !/^\/(share|invite|open\/[^/]+)\/?$/.test(new URL(page).pathname),
      // lastmod is the date the built page itself states, never the build day:
      // Google ignores the dates of a site that stamps every page on every
      // publish. A page that states no date (home, the section pages, legal)
      // gets none. The catch matters: the plugin answers an error in here by
      // writing no sitemap at all.
      serialize: async (item) => {
        const html = await readFile(distFile(item.url), 'utf8').catch(() => '');
        return { ...item, lastmod: modifiedDate(html) };
      },
    }),
  ],
  build: {
    // Emit /faq.html rather than /faq/index.html. GitHub Pages serves both,
    // but flat files keep the crawlable URL identical to the one in the
    // sitemap, with no trailing-slash redirect hop for a crawler to follow.
    format: 'file',
  },
});
