// On Android an intent link opens the app when it is installed and Google Play
// when it is not, so a tap on a track link needs no page in between. It names
// the app's package, because another build of ours may answer the same scheme.
//
// Everywhere else the link stays as it is: iOS has no such link and shows an
// error for a scheme nothing answers, and the browsers inside other apps
// ("; wv" in the user agent) often refuse intent links.
import { ANDROID_PACKAGE, APP_SCHEME } from '../data/appLink';

const ua = navigator.userAgent;

if (/Android/.test(ua) && !/; wv\)/.test(ua)) {
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[data-app-path]');
    if (!link) return;
    // Read at the tap: StoreSource has by then put the visit's source into the
    // store links of the page. The Play link keeps its referrer last.
    const play = document.querySelector<HTMLAnchorElement>('a.badge-play');
    if (!play) return;
    const store = play.href.replace(/%26utm_medium%3Dtrack$/, '') + '%26utm_medium%3Dtrack';
    link.href =
      `intent://${link.dataset.appPath}#Intent;scheme=${APP_SCHEME};package=${ANDROID_PACKAGE};` +
      `S.browser_fallback_url=${encodeURIComponent(store)};end`;
  });
}
