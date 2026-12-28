import type { Advice, ServiceAdvice, Verdict } from './advice.ts';

// Every sentence of the answer, apart from the drawing so it can be tested.

const titles = (n: number) => (n === 1 ? '1 title' : `${n} titles`);

/** "both" or "all 3". */
const every = (n: number) => (n === 2 ? 'both' : `all ${n}`);

function listed(names: string[]): string {
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
}

/** `chosen` is how many services the person ticked, 0 for none. */
export function headline({ services }: Advice, chosen: number): string {
  if (chosen === 0) {
    if (services.length === 0) return 'No service has these.';
    return services.length === 1 ? 'You need just one.' : `You need ${services.length}.`;
  }
  const count = (verdict: Verdict) => services.filter((s) => s.verdict === verdict).length;
  const keep = count('keep');
  if (keep > 0) return keep === chosen ? (chosen === 1 ? 'Keep it.' : `Keep ${every(chosen)}.`) : `Keep ${keep} of ${chosen}.`;
  if (count('month') > 0) return chosen === 1 ? 'One month is enough.' : 'One month at a time.';
  return chosen === 1 ? 'You can cancel it.' : `You can cancel ${every(chosen)}.`;
}

export function underHeadline({ services, covered }: Advice, chosen: number, picked: number, nameOf: (service: number) => string): string {
  const share = covered.length === picked
    ? picked === 1 ? 'the title' : `${every(picked)} titles`
    : `${covered.length} of the ${titles(picked)}`;
  if (chosen === 0) {
    if (services.length === 0) return 'No subscription we know in this country has a title you picked.';
    return `${listed(services.map((s) => nameOf(s.service)))} ${services.length === 1 ? 'has' : 'have'} ${share} you picked.`;
  }
  if (covered.length === 0) return 'None of your services has a title you picked.';
  const named = (verdict: Verdict) => services.filter((s) => s.verdict === verdict).map((s) => nameOf(s.service));
  const month = named('month');
  const cancel = named('cancel');
  return [
    `Your ${chosen === 1 ? 'service has' : `${chosen} services have`} ${share} you picked.`,
    chosen > 1 && month.length > 0 && `${listed(month)} ${month.length === 1 ? 'is worth one month' : 'are worth one month each'}.`,
    cancel.length > 0 && `Cancel ${listed(cancel)} and you still have ${covered.length === 1 ? 'it' : every(covered.length)}.`,
  ].filter(Boolean).join(' ');
}

/** What stands under a service's name. */
export function reason({ verdict, has, only }: ServiceAdvice, chosen: number): string {
  if (has.length === 0) return 'None of your titles';
  if (verdict === 'cancel') return `${titles(has.length)}, and your other services have ${has.length === 1 ? 'it' : 'them'} too`;
  if (chosen === 1 || only.length === 0) return titles(has.length);
  return only.length === has.length ? `${titles(has.length)}, only here` : `${titles(has.length)}, ${only.length} only here`;
}
