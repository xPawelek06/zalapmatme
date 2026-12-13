// Wspólne części generatorów lekcji działu „Potęgi i pierwiastki”: zapis liczb, pola i powtarzające się kroki.
import { plural } from '../../lib/fraction-words';
import type { InputField, InputStep, InputTask } from '../input-task';

export { drawUntil, fr, mx, pick, type Pair } from '../ulamki-lekcje/shared';

/** Liczba od 5 cyfr ze spacją co trzy cyfry: 45 000. */
export const big = (n: number) => (n < 10000 ? String(n) : String(n).replace(/\B(?=(\d{3})+$)/g, ' '));
/** To samo mnożenie wiele razy: 3 · 3 · 3 · 3. */
export const product = (factor: number | string, count: number) => Array.from({ length: count }, () => factor).join(' · ');
export const factorsWord = (count: number) => `${count} ${plural(count, 'czynnik', 'czynniki', 'czynników')}`;
export const placesWord = (count: number) => `${count} ${plural(count, 'miejsce', 'miejsca', 'miejsc')}`;

export const ONE_POWER = 'Zapisz w postaci jednej potęgi:';
/** Bez dwukropka po podstawie, bo przy dzieleniu wyglądałby jak drugi znak działania. */
export const asPowerOf = (base: number, expression: string) => `Zapisz ${expression} jako potęgę liczby ${base}.`;

export const numField = (answer: number, step: number, label = 'Wynik'): InputField => ({ kind: 'num', label, answer, step });
/** baseFixed: polecenie podaje podstawę, więc 2^6 nie może być zapisane jako 4^3. */
export const powerField = (base: number, exponent: number, step: number, baseFixed = false): InputField =>
  ({ kind: 'power', label: 'Potęga', answer: [base, exponent], step, ...(baseFixed ? { baseFixed: true as const } : {}) });

export function makeTask(type: string, seed: number, prompt: string, fields: InputField[], steps: [string, string][], hint: string): InputTask {
  return { type, seed, prompt, fields, steps: steps.map(([label, text]): InputStep => ({ label, text })), hint };
}

/** Kolejne mnożenia: „3 · 3 = 9, 9 · 3 = 27.” */
export function multiplyChain(base: number, exponent: number): string {
  const parts: string[] = [];
  for (let k = 2, value = base; k <= exponent; k++, value *= base) parts.push(`${big(value)} · ${base} = ${big(value * base)}`);
  return `${parts.join(', ')}.`;
}

/** Liczby, które są potęgami mniejszej liczby: [liczba, podstawa, wykładnik]. */
export const HIDDEN_POWERS: [number, number, number][] = [[4, 2, 2], [8, 2, 3], [16, 2, 4], [32, 2, 5], [9, 3, 2], [27, 3, 3], [81, 3, 4], [25, 5, 2], [125, 5, 3], [100, 10, 2], [1000, 10, 3]];

export function primeFactors(n: number): number[] {
  const factors: number[] = [];
  for (let d = 2; n > 1; d++) while (n % d === 0) { factors.push(d); n /= d; }
  return factors;
}

/** 6√2, a przy jedynce samo √2. */
export const rootText = (k: number, m: number, sign = '√') => `${k === 1 ? '' : k}${sign}${m}`;
