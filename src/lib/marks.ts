// Kolorowe ramki wyrazów: „[k2|− 5y]” to ramka w kolorze 2 (0 = szara). Używane w lekcjach i rozwiązaniach.
import { next, term, type Term } from './algebra';
import { richText } from './fraction-pictures';

const MARK = /(\[k\d\|[^\]]*\])/;

export const markText = (source: string, inner: (text: string) => string = richText): string =>
  source.split(MARK).map((part) => {
    const match = part.match(/^\[k(\d)\|(.*)\]$/);
    return match ? `<span class="tm k${match[1]}">${inner(match[2]!)}</span>` : part && inner(part);
  }).join('');

/** Ten sam tekst bez ramek. */
export const unmark = (source: string): string => source.replace(/\[k\d\|([^\]]*)\]/g, '$1');

export const mark = (color: number, text: string) => `[k${color}|${text}]`;
/** Suma, w której każdy wyraz stoi w ramce razem ze swoim znakiem. color null: bez ramki. */
export const markedSum = (terms: Term[], color: (one: Term, index: number) => number | null): string =>
  terms.map((one, i) => {
    const text = i ? next(one).trimStart() : term(one), k = color(one, i);
    return k === null ? text : mark(k, text);
  }).join(' ');
