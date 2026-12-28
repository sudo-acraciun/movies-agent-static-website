// What the keep or cancel tool (/keep-or-cancel) knows about countries and
// services. Read by the page, by its script in the browser and by
// scripts/keep-or-cancel-data.mjs, so it imports nothing.

// Only countries where the source knows the big services. The Philippines and
// South Africa are left out because it lists no Disney+ there (December 2026),
// and a tool that forgets one gives wrong advice.
export const COUNTRIES = [
  { code: 'US', name: 'United States' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'CA', name: 'Canada' },
  { code: 'AU', name: 'Australia' },
  { code: 'IE', name: 'Ireland' },
  { code: 'NZ', name: 'New Zealand' },
  { code: 'IN', name: 'India' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'ES', name: 'Spain' },
  { code: 'IT', name: 'Italy' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'BE', name: 'Belgium' },
  { code: 'SE', name: 'Sweden' },
  { code: 'PL', name: 'Poland' },
  { code: 'RO', name: 'Romania' },
  { code: 'BR', name: 'Brazil' },
  { code: 'MX', name: 'Mexico' },
];

const NAMES: Record<string, string> = {
  'Amazon Prime Video': 'Prime Video',
  'Disney Plus': 'Disney+',
  'Paramount Plus': 'Paramount+',
  'Apple TV Plus': 'Apple TV+',
  'Discovery Plus': 'Discovery+',
  'AMC Plus': 'AMC+',
  'MGM Plus': 'MGM+',
  Binge: 'BINGE',
  'Sky Showtime': 'SkyShowtime',
  'Sony Liv': 'Sony LIV',
  Sonyliv: 'Sony LIV',
  'Now TV': 'NOW',
  'Now TV Cinema': 'NOW',
  'Wow Fiction': 'WOW',
  'RTL+ Max': 'RTL+',
  'Joyn Plus': 'Joyn+',
  'CANAL+': 'Canal+',
  'Movistar Plus+ Ficción Total': 'Movistar Plus+',
  'Anime Digital Network': 'ADN',
  'Animation Digital Network': 'ADN',
  'Neon TV': 'Neon',
  'Club Illico': 'illico+',
};

// Live TV, cable and phone packages, public broadcasters, and shops and
// channels that are not a subscription of their own. Nobody weighs these
// against Netflix title by title.
export const NOT_COUNTED = new Set([
  'YouTube TV', 'fuboTV', 'Philo', 'Spectrum On Demand', 'FXNow', 'TBS', 'TNT', 'tru TV',
  'Sky Go', 'BBC iPlayer', 'VI movies and tv', 'Magenta TV+', 'Molotov TV', 'SFR Play',
  'Tivify', 'Timvision', 'Tele2 Play', 'Telenet', 'Be TV Go', 'Ziggo TV', 'Claro tv+',
  'Netflix Kids', 'Lionsgate+', 'Sony Pictures Core', 'Sony Pictures', 'Sony One',
  'Seven Entertainment', 'Movie Sphere+',
]);

/**
 * One name per service. TMDB lists an ad tier, or the same service bought
 * through Amazon, Apple or Roku, as a service of its own; for "do I need it"
 * they are one.
 */
export function serviceName(name: string): string {
  const plain = name
    .replace(/\s+/g, ' ')
    .replace(/ (Amazon|Apple TV|Roku Premium) Channel ?$/i, '')
    .replace(/ (Standard |Basic )?with Ads$/i, '')
    .replace(/^Peacock Premium( Plus)?$/i, 'Peacock')
    .replace(/^Paramount(\+| Plus) .*$/i, 'Paramount Plus')
    .trim();
  return NAMES[plain] ?? plain;
}
