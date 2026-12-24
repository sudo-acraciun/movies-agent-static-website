import usualGenres from '../../data/usualGenres.json';
import { readAppLink } from './appLink.ts';
import { drawCard, MIN_WALL_POSTERS, wallOf, type Look } from './draw.ts';
import { filmFinder, type FilmIndex } from './films.ts';
import { readHistory } from './history.ts';
import { pagesFor } from './pages.ts';
import { loadPictures, type Pictures } from './pictures.ts';
import { FileProblem } from './problem.ts';
import { tasteOf, type Taste } from './taste.ts';

// The film taste card on /film-taste-card. Everything happens in this browser:
// the file is read here, and the only things fetched are the film index, the
// same for everyone, and the pictures drawn on the card.
const FILMS = '/taste-card/films.json';
const GENERIC = 'Something went wrong while making your card. Try again.';
const OFFLINE = "The film data didn't load. Check your connection and try again.";

const tool = document.querySelector<HTMLElement>('[data-taste-tool]');
if (tool) start(tool);

function start(tool: HTMLElement): void {
  const find = <T extends HTMLElement>(name: string) => tool.querySelector<T>(`[data-${name}]`)!;
  const drop = find<HTMLElement>('drop');
  const input = find<HTMLInputElement>('file');
  const status = find<HTMLElement>('status');
  const result = find<HTMLElement>('result');
  const preview = find<HTMLImageElement>('preview');
  const note = find<HTMLElement>('note');
  const offer = find<HTMLElement>('offer');
  const form = find<HTMLFormElement>('look');
  const share = find<HTMLButtonElement>('share');
  const save = find<HTMLAnchorElement>('save');
  const canvas = document.createElement('canvas');

  let card: { taste: Taste; pictures: Pictures } | null = null;
  let picture: File | null = null;
  // Each file or redraw takes a number; an older one that ends late is dropped.
  let run = 0;

  const say = (words: string, problem = false) => {
    status.textContent = words;
    status.toggleAttribute('data-problem', problem);
  };

  async function make(read: () => Promise<{ taste: Taste; name?: string; note: string; hasApp: boolean }>): Promise<void> {
    const mine = ++run;
    result.hidden = true;
    say('Reading your films…');
    try {
      const { taste, name, note: words, hasApp } = await read();
      if (mine !== run) return;
      const pictures = await loadPictures(taste, (done, all) => {
        if (mine === run) say(`Fetching posters, ${done} of ${all}…`);
      });
      if (mine !== run) return;
      card = { taste, pictures };
      if (name != null) (form.elements.namedItem('name') as HTMLInputElement).value = name;
      const posters = form.querySelector<HTMLInputElement>('[name="background"][value="posters"]')!;
      const plain = form.querySelector<HTMLInputElement>('[name="background"][value="plain"]')!;
      posters.disabled = wallOf(taste, pictures).length < MIN_WALL_POSTERS;
      (posters.disabled ? plain : posters).checked = true;
      const pages = pagesFor(taste);
      for (const choice of form.querySelectorAll<HTMLInputElement>('[name="page"]')) {
        choice.disabled = !pages.some((page) => page === choice.value);
        if (choice.checked && choice.disabled) form.querySelector<HTMLInputElement>('[name="page"][value="summary"]')!.checked = true;
      }
      note.textContent = words;
      offer.hidden = hasApp;
      await redraw();
      say('Your card is ready.');
      result.hidden = false;
      result.scrollIntoView({ block: 'nearest' });
    } catch (error) {
      if (mine !== run) return;
      card = null;
      say(error instanceof FileProblem ? error.message : GENERIC, true);
    }
  }

  async function redraw(): Promise<void> {
    if (!card) return;
    const mine = ++run;
    const chosen = new FormData(form);
    const look: Look = {
      page: String(chosen.get('page') ?? 'summary') as Look['page'],
      size: chosen.get('size') === 'feed' ? 'feed' : 'story',
      background: chosen.get('background') === 'plain' ? 'plain' : 'posters',
      colour: String(chosen.get('colour') ?? 'gold') as Look['colour'],
      name: String(chosen.get('name') ?? '').trim(),
    };
    drawCard(canvas, card.taste, look, card.pictures);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.94));
    if (mine !== run) return;
    if (!blob) throw new Error('no picture');
    picture = new File([blob], `film-taste-${look.page}-${look.size}.jpg`, { type: blob.type });
    const old = preview.src;
    preview.src = URL.createObjectURL(picture);
    preview.width = canvas.width;
    preview.height = canvas.height;
    preview.alt = describe(card.taste, look.name);
    save.href = preview.src;
    save.download = picture.name;
    if (old) URL.revokeObjectURL(old);
    share.hidden = !navigator.canShare?.({ files: [picture] });
  }

  async function fromFiles(files: File[]): Promise<{ taste: Taste; note: string; hasApp: boolean }> {
    const history = await readHistory(files.map((file) => ({ name: file.name, bytes: () => file.arrayBuffer() })));
    const { matched, ...taste } = tasteOf(history, filmFinder(await filmIndex()), usualGenres);
    if (taste.genres.length === 0) throw new FileProblem("None of the films in that file could be found, so there is nothing to draw.");
    const all = history.films.length;
    return {
      taste,
      hasApp: history.source === 'ilikemovies',
      note:
        matched === all
          ? `Made from all ${all.toLocaleString('en-US')} films in your file.`
          : `Made from ${all.toLocaleString('en-US')} films. Genres, directors and posters come from ${matched.toLocaleString('en-US')} of them; this page doesn't know the others.`,
    };
  }

  const choose = (list: FileList | null | undefined) => {
    const files = [...(list ?? [])];
    if (files.length > 0) void make(() => fromFiles(files));
  };
  input.addEventListener('change', () => {
    choose(input.files);
    // So that choosing the same file again counts as a change.
    input.value = '';
  });
  // The whole page takes the drop: a file let go beside the box would
  // otherwise open in place of the page.
  document.addEventListener('dragover', (event) => {
    event.preventDefault();
    drop.toggleAttribute('data-over', drop.contains(event.target as Node));
  });
  document.addEventListener('dragleave', () => drop.removeAttribute('data-over'));
  document.addEventListener('drop', (event) => {
    event.preventDefault();
    drop.removeAttribute('data-over');
    choose(event.dataTransfer?.files);
  });

  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('input', () => {
    redraw().catch(() => say(GENERIC, true));
  });
  share.addEventListener('click', () => {
    // Closing the share sheet rejects too, and is no problem to report.
    if (picture) navigator.share({ files: [picture] }).catch(() => {});
  });

  tool.hidden = false;

  // Taken out of the address by the page's inline script, before anything
  // could record it.
  const fragment = (window as { tasteCardData?: string }).tasteCardData;
  if (fragment) {
    const handed = readAppLink(fragment, usualGenres);
    if (handed) void make(async () => ({ ...handed, note: 'Made from your history in I Like Movies.', hasApp: true }));
    else say('That link is incomplete. Open it from the app again.', true);
  }
}

let index: Promise<FilmIndex> | null = null;

function filmIndex(): Promise<FilmIndex> {
  index ??= fetch(FILMS)
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json() as Promise<FilmIndex>;
    })
    .catch(() => {
      index = null;
      throw new FileProblem(OFFLINE);
    });
  return index;
}

function describe(taste: Taste, name: string): string {
  const parts = [
    `${name ? `${name}’s` : 'My'} film taste card.`,
    `Mostly ${taste.genres[0].name}.`,
    taste.softSpot ? `A soft spot for ${taste.softSpot}.` : '',
    taste.directors.length > 0 ? `Most-watched directors: ${taste.directors.map((person) => person.name).join(', ')}.` : '',
  ];
  return parts.filter(Boolean).join(' ');
}
