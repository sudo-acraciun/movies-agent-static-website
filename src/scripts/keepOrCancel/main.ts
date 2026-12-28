import { adviceFor, type ServiceAdvice, type Verdict } from './advice.ts';
import type { CountryIndex, TitleIndex } from './data.ts';
import { headline, reason, underHeadline } from './words.ts';
import { titleKey } from '../tasteCard/films.ts';

// The tool on /keep-or-cancel. What a person picks stays in this browser: the
// only things fetched are the list of titles and the country's list, the same
// for everyone, and the posters.
const FILES = '/keep-or-cancel';
const WALL = 24;
const FOUND = 12;
const MOST_PICKS = 20;
const WORDS: Record<Verdict, string> = { keep: 'Keep', month: 'One month', cancel: 'Cancel' };

const tool = document.querySelector<HTMLElement>('[data-koc]');
if (tool) void start(tool);

async function json<T>(name: string): Promise<T> {
  const response = await fetch(`${FILES}/${name}.json`);
  if (!response.ok) throw new Error(`${name}: ${response.status}`);
  return response.json();
}

function element<K extends keyof HTMLElementTagNameMap>(tag: K, name = '', words = ''): HTMLElementTagNameMap[K] {
  const made = document.createElement(tag);
  if (name) made.className = name;
  if (words) made.textContent = words;
  return made;
}

async function start(tool: HTMLElement): Promise<void> {
  const find = <T extends HTMLElement>(name: string) => tool.querySelector<T>(`[data-${name}]`)!;
  const country = find<HTMLSelectElement>('country');
  const services = find('services');
  const search = find<HTMLInputElement>('search');
  const wall = find('wall');
  const more = find<HTMLButtonElement>('more');
  const none = find('none');
  const answer = find('answer');
  const bar = find('bar');

  const picks: number[] = [];
  const mine = new Set<string>();
  let titles: TitleIndex;
  let here: CountryIndex;
  let keys: string[];
  let shown = WALL;
  // Picks found by searching stand first on the wall. Held still while the
  // person taps, so no poster moves under the thumb.
  let first: number[] = [];

  const poster = (title: number, width: 92 | 185) => {
    const picture = element('img');
    picture.src = `https://image.tmdb.org/t/p/w${width}/${titles.posters[title]}.jpg`;
    picture.alt = '';
    picture.loading = 'lazy';
    picture.width = width;
    picture.height = Math.round(width * 1.5);
    return picture;
  };

  function drawServices(): void {
    services.replaceChildren(...here.services.map((name) => {
      const label = element('label', 'koc-service');
      const box = element('input');
      box.type = 'checkbox';
      box.checked = mine.has(name);
      box.addEventListener('change', () => {
        if (box.checked) mine.add(name);
        else mine.delete(name);
        drawAnswer();
      });
      label.append(box, element('span', '', name));
      return label;
    }));
  }

  function drawWall(): void {
    const wanted = titleKey(search.value);
    let list: number[];
    if (wanted) {
      const starts = keys.flatMap((key, i) => (key.startsWith(wanted) ? [i] : []));
      const holds = keys.flatMap((key, i) => (key.includes(wanted) && !key.startsWith(wanted) ? [i] : []));
      list = [...starts, ...holds].slice(0, FOUND);
    } else {
      const streaming = titles.wall.filter((i) => here.on[i].length > 0 && !first.includes(i));
      list = [...first, ...streaming].slice(0, shown);
    }
    wall.toggleAttribute('data-found', wanted !== '');
    none.hidden = list.length > 0;
    more.hidden = wanted !== '' || shown >= 96;
    wall.replaceChildren(...list.map((title) => {
      const button = element('button', 'koc-title');
      button.type = 'button';
      const name = `${titles.names[title]} (${titles.years[title]}${titles.series[title] ? ', series' : ''})`;
      button.title = name;
      button.setAttribute('aria-label', name);
      button.setAttribute('aria-pressed', String(picks.includes(title)));
      button.append(poster(title, 185), element('span', 'koc-name', name));
      button.addEventListener('click', () => {
        const at = picks.indexOf(title);
        if (at >= 0) picks.splice(at, 1);
        else if (picks.length < MOST_PICKS) picks.push(title);
        button.setAttribute('aria-pressed', String(picks.includes(title)));
        drawAnswer();
      });
      return button;
    }));
  }

  function serviceRow(row: ServiceAdvice, chosen: number): HTMLElement {
    const box = element('div', `koc-row koc-${row.verdict}`);
    const head = element('div', 'koc-row-head');
    head.append(
      element('h3', '', here.services[row.service]),
      element('strong', 'koc-verdict', chosen === 0 && row.verdict === 'keep' ? 'Take' : WORDS[row.verdict]),
    );
    box.append(head, element('p', '', reason(row, chosen)));
    if (row.has.length > 0) box.append(strip(row.has));
    return box;
  }

  function strip(list: number[]): HTMLElement {
    const posters = element('div', 'koc-strip');
    posters.append(...list.map((pick) => {
      const picture = poster(picks[pick], 92);
      picture.alt = titles.names[picks[pick]];
      picture.title = titles.names[picks[pick]];
      return picture;
    }));
    return posters;
  }

  function drawAnswer(): void {
    find('count').textContent = picks.length === 0 ? '' : `${picks.length} picked`;
    find('bar-count').textContent = `${picks.length} picked`;
    answer.hidden = picks.length === 0;
    placeBar();
    if (picks.length === 0) return;

    const chosen = here.services.flatMap((name, i) => (mine.has(name) ? [i] : []));
    const advice = adviceFor(picks.map((title) => here.on[title]), chosen, here.services.length);
    find('headline').textContent = headline(advice, chosen.length);
    find('under').textContent = underHeadline(advice, chosen.length, picks.length, (service) => here.services[service]);
    find('few').hidden = picks.length >= 5;
    find('rows').replaceChildren(...advice.services.map((row) => serviceRow(row, chosen.length)));

    const adds = find('adds');
    adds.hidden = advice.adds.length === 0;
    find('adds-list').replaceChildren(...advice.adds.slice(0, 3).map(({ service, titles: list }) => {
      const row = element('div', 'koc-row');
      const head = element('div', 'koc-row-head');
      head.append(element('h3', '', here.services[service]), element('strong', 'koc-verdict', `+${list.length}`));
      row.append(head, strip(list));
      return row;
    }));

    const nowhere = find('nowhere');
    nowhere.hidden = advice.nowhere.length === 0;
    if (!nowhere.hidden) find('nowhere-list').replaceChildren(strip(advice.nowhere));
  }

  // The answer is below the posters, off screen on a phone, so a bar leads to
  // it until it is in view.
  let answerSeen = false;
  let toolSeen = false;
  const placeBar = () => {
    bar.hidden = picks.length === 0 || answerSeen || !toolSeen;
  };
  const watch = (target: HTMLElement, seen: (now: boolean) => void) =>
    new IntersectionObserver(([entry]) => {
      seen(entry.isIntersecting || (target === answer && entry.boundingClientRect.top < 0 && !answer.hidden));
      placeBar();
    }).observe(target);
  watch(answer, (now) => (answerSeen = now));
  watch(tool, (now) => (toolSeen = now));
  bar.querySelector('button')!.addEventListener('click', () => answer.scrollIntoView({ block: 'start' }));

  async function open(): Promise<void> {
    here = await json<CountryIndex>(country.value.toLowerCase());
    drawServices();
    drawWall();
    drawAnswer();
  }

  search.addEventListener('input', () => {
    if (search.value === '') first = picks.filter((title) => !first.includes(title)).concat(first.filter((title) => picks.includes(title)));
    drawWall();
  });
  more.addEventListener('click', () => {
    shown += WALL;
    drawWall();
  });
  country.addEventListener('change', () => void open().catch(failed));

  const failed = () => {
    find('problem').hidden = false;
  };
  const region = /-([A-Z]{2})$/.exec(navigator.language)?.[1];
  if (region && [...country.options].some(({ value }) => value === region)) country.value = region;
  try {
    titles = await json<TitleIndex>('titles');
    keys = titles.names.map(titleKey);
    await open();
    tool.hidden = false;
  } catch {
    tool.hidden = false;
    failed();
  }
}
