// Wyrażenia algebraiczne: zapis sum („3x − 5y + 2”) i czytanie odpowiedzi wpisanej przez ucznia.

/** Wyraz sumy: współczynnik i litery po kolei (bez liter: wyraz wolny). −5y to { c: −5, v: 'y' }. */
export interface Term { c: number; v: string }

/** Spacja, po której wiersz się nie łamie: znak zostaje przy swoim wyrazie. */
const NB = '\u00A0';
export const minus = (n: number) => (n < 0 ? `−${-n}` : String(n));
/** Sam wyraz bez znaku: 5y, x, 7. */
export const bare = ({ c, v }: Term) => (v === '' ? String(Math.abs(c)) : `${Math.abs(c) === 1 ? '' : Math.abs(c)}${v}`);
/** Wyraz ze swoim znakiem: −5y. */
export const term = (t: Term) => `${t.c < 0 ? '−' : ''}${bare(t)}`;
/** Kolejny wyraz w sumie: „ − 5y”. */
export const next = (t: Term) => ` ${t.c < 0 ? '−' : '+'}${NB}${bare(t)}`;
export const sum = (terms: Term[]) => terms.map((t, i) => (i ? next(t) : term(t))).join('');

/** Dodaje wyrazy podobne. Kolejność: jak przy pierwszym wystąpieniu, wyraz wolny na końcu. */
export function reduceTerms(terms: Term[]): Term[] {
  const total = new Map<string, number>();
  for (const { c, v } of terms) total.set(v, (total.get(v) ?? 0) + c);
  const rest = [...total].map(([v, c]) => ({ c, v })).filter(({ c }) => c !== 0);
  const ordered = [...rest.filter(({ v }) => v), ...rest.filter(({ v }) => !v)];
  return ordered.length ? ordered : [{ c: 0, v: '' }];
}

export interface Parsed { terms: Term[]; brackets: boolean }

/** Czyta sumę wpisaną z klawiatury: „3x-2*y + 5”, „-(x - 3)”. Nieczytelny zapis: null. */
export function parseExpression(source: string): Parsed | null {
  const text = source.toLowerCase().replace(/\s/g, '').replace(/[−–—]/g, '-').replace(/[·•×]/g, '*');
  let at = 0, brackets = false;

  function monomial(): Term | null {
    const match = text.slice(at).match(/^(?:\d{1,6}|[a-z])(?:\*(?:\d{1,6}|[a-z])|[a-z])*/);
    if (!match) return null;
    at += match[0].length;
    const numbers = match[0].match(/\d+/g) ?? [], letters = match[0].match(/[a-z]/g) ?? [];
    return { c: numbers.reduce((product, n) => product * Number(n), 1), v: letters.sort().join('') };
  }

  function expression(): Term[] | null {
    const terms: Term[] = [];
    for (let first = true; first || text[at] === '+' || text[at] === '-'; first = false) {
      const sign = text[at] === '-' ? -1 : 1;
      if (text[at] === '+' || text[at] === '-') at++;
      if (text[at] === '(') {
        at++;
        brackets = true;
        const inside = expression();
        if (!inside || text[at] !== ')') return null;
        at++;
        terms.push(...inside.map(({ c, v }) => ({ c: sign * c, v })));
      } else {
        const one = monomial();
        if (!one) return null;
        terms.push({ c: sign * one.c, v: one.v });
      }
    }
    return terms;
  }

  const terms = expression();
  return terms && at === text.length ? { terms, brackets } : null;
}

const key = (terms: Term[]) => reduceTerms(terms).map(({ c, v }) => `${c}${v}`).sort().join(' ');
export const sameExpression = (a: Term[], b: Term[]): boolean => key(a) === key(b);
/** Nie da się już nic dodać: każdy rodzaj wyrazu jest raz. */
export const isReduced = (terms: Term[]): boolean => reduceTerms(terms).length === terms.length;
