// What to do with each service, going by the titles a person picked. Positions
// everywhere: a service is its place in CountryIndex.services, a title its
// place in the list of picks.

export type Verdict = 'keep' | 'month' | 'cancel';

export interface ServiceAdvice {
  service: number;
  verdict: Verdict;
  /** The picked titles it has. */
  has: number[];
  /** Those of them that none of the other services in question has. */
  only: number[];
}

export interface Advice {
  /** Keep first, then one month, then cancel; most titles first in each. */
  services: ServiceAdvice[];
  /** The picked titles the services have between them. */
  covered: number[];
  /** Services the person does not have, by how many missing titles they add. */
  adds: { service: number; titles: number[] }[];
  /** The picked titles on none of the services this page knows. */
  nowhere: number[];
}

const ORDER: Verdict[] = ['keep', 'month', 'cancel'];

/**
 * The fewest services that still have everything `mine` have between them. Of
 * two answers of one size, the one whose services have more of the titles.
 */
function fewest(on: number[][], mine: number[]): number[] {
  const useful = mine.filter((service) => on.some((services) => services.includes(service)));
  const wanted = on
    .map((services) => useful.reduce((bits, service, i) => bits | (services.includes(service) ? 1 << i : 0), 0))
    .filter((bits) => bits > 0);
  const size = (set: number) => useful.filter((_, i) => set & (1 << i)).length;
  const weight = (set: number) => useful.reduce((sum, _, i) => sum + (set & (1 << i) ? wanted.filter((bits) => bits & (1 << i)).length : 0), 0);
  let best = (1 << useful.length) - 1;
  for (let set = 0; set < 1 << useful.length; set++) {
    if (!wanted.every((bits) => bits & set)) continue;
    const less = size(set) - size(best);
    if (less < 0 || (less === 0 && weight(set) > weight(best))) best = set;
  }
  return useful.filter((_, i) => best & (1 << i));
}

/**
 * `on` holds the services of each picked title, `mine` the services the person
 * has. With none chosen the question becomes which ones to take, out of all of
 * `count`, so only the needed ones come back.
 */
export function adviceFor(on: number[][], mine: number[], count: number): Advice {
  const all = Array.from({ length: count }, (_, i) => i);
  const asked = mine.length > 0 ? mine : all;
  const needed = fewest(on, asked);
  const titlesOf = (service: number) => on.flatMap((services, title) => (services.includes(service) ? [title] : []));
  const onNoneOf = (title: number, others: number[]) => !on[title].some((service) => others.includes(service));

  const services = (mine.length > 0 ? mine : needed)
    .map((service): ServiceAdvice => {
      const has = titlesOf(service);
      const alone = (among: number[]) => has.filter((title) => onNoneOf(title, among.filter((other) => other !== service)));
      // Against the services that stay: a service is only there for what the
      // others that stay do not have.
      const verdict = !needed.includes(service) ? 'cancel' : alone(needed).length === 1 ? 'month' : 'keep';
      return { service, verdict, has, only: alone(mine.length > 0 ? mine : needed) };
    })
    .sort((a, b) => ORDER.indexOf(a.verdict) - ORDER.indexOf(b.verdict) || b.has.length - a.has.length || a.service - b.service);

  const picks = on.map((_, title) => title);
  const covered = picks.filter((title) => !onNoneOf(title, asked));
  const missing = picks.filter((title) => !covered.includes(title));
  return {
    services,
    covered,
    adds: all
      .filter((service) => !asked.includes(service))
      .map((service) => ({ service, titles: missing.filter((title) => on[title].includes(service)) }))
      .filter(({ titles }) => titles.length > 0)
      .sort((a, b) => b.titles.length - a.titles.length || a.service - b.service),
    nowhere: picks.filter((title) => on[title].length === 0),
  };
}
