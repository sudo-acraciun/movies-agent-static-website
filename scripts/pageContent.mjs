// What a page says, without the parts every page shares. A new navbar, footer
// or style changes the bytes of the whole site and the content of no page, so
// scripts/indexnow.mjs compares pages by this and not by their bytes.
//
// Kept: the title, the meta tags, the structured data and the text and links
// of <main>. Left out: the header, the footer, styles, scripts and the class
// markers Astro adds for them. A page without a <main> counts as a whole.
export function ownContent(html) {
  const main = html.match(/<main\b[\s\S]*<\/main>/)?.[0];
  if (!main) return html;
  const head = html.match(/<head\b[\s\S]*?<\/head>/)?.[0] ?? '';
  const tags = head.match(/<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link rel="canonical"[^>]*>/g) ?? [];
  const data = html.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) ?? [];
  const body = main
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '')
    .replace(/ data-astro-cid-[\w-]+(="[^"]*")?/g, '');
  return [...tags, ...data, body].join('\n');
}

// build.format 'file' (astro.config.mjs): /x/y is served from x/y.html, / from index.html.
export function distFile(url) {
  const path = new URL(url).pathname;
  return path === '/' ? 'dist/index.html' : `dist${decodeURIComponent(path)}.html`;
}

/**
 * The day the page's structured data gives as its last content change
 * (`modified` in src/data/), or undefined for a page that states none.
 */
export function modifiedDate(html) {
  return html.match(/"dateModified":"(\d{4}-\d{2}-\d{2})"/)?.[1];
}

/** Runs `work` over `items`, at most `limit` at a time; results in order. */
export async function inParallel(items, limit, work) {
  const results = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      results[i] = await work(items[i]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}
