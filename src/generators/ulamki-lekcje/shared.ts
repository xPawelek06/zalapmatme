// Wspólne części generatorów lekcji działu Ułamki: losowanie, zapis i powtarzające się kroki.
import { gcd, lcm } from '../../lib/fraction';
import { plural } from '../../lib/fraction-words';
import type { RandomSource } from '../../lib/random';
import type { InputField, InputStep } from '../input-task';

export type Pair = [number, number];

/** Zapis dla richText: ułamek i liczba mieszana. */
export const fr = (n: number, d: number) => `{{${n}/${d}}}`;
export const mx = (w: number, n: number, d: number) => `{{${w} ${n}/${d}}}`;

export const SIMPLEST = 'Wynik zapisz w najprostszej postaci.';

/** Limit mianowników, ten sam co w temacie „Działania łączne” (decyzja Pawła 2026-12-10). */
export const MAX_DENOMINATOR = 36;

export const PEOPLE: [string, 'm' | 'f'][] = [['Tomek', 'm'], ['Ola', 'f'], ['Kuba', 'm'], ['Zosia', 'f'], ['Bartek', 'm'], ['Kasia', 'f']];

export function pick<T>(random: RandomSource, items: readonly T[]): T {
  return items[random.int(0, items.length - 1)]!;
}

export function pickPerson(random: RandomSource): { name: string; she: boolean } {
  const [name, gender] = pick(random, PEOPLE);
  return { name, she: gender === 'f' };
}

/** Losuje, aż warunek będzie spełniony. Po 500 próbach zwraca stały przykład. */
export function drawUntil<T>(draw: () => T, accept: (value: T) => boolean, fallback: T): T {
  for (let i = 0; i < 500; i++) {
    const value = draw();
    if (accept(value)) return value;
  }
  return fallback;
}

/** Licznik mniejszy od d i nieskracalny z d. */
export function coprimeBelow(random: RandomSource, d: number): number {
  let r: number;
  do { r = random.int(1, d - 1); } while (gcd(r, d) !== 1);
  return r;
}

/** Ułamek właściwy nieskracalny o mianowniku z zakresu. */
export function properFraction(random: RandomSource, minD: number, maxD: number): Pair {
  const d = random.int(minD, maxD);
  return [coprimeBelow(random, d), d];
}

export function reduce(n: number, d: number): Pair {
  const g = gcd(n, d);
  return [n / g, d / g];
}

/** Całości i reszta: 11/4 → [2, 3]. */
export function wholeAndRest(n: number, d: number): Pair {
  return [Math.floor(n / d), n % d];
}

/** Ułamek właściwy albo liczba mieszana, zależnie od wartości (bez wyniku całkowitego). */
export function simplestText(n: number, d: number): string {
  const [a, b] = reduce(n, d);
  if (a < b) return fr(a, b);
  const [w, r] = wholeAndRest(a, b);
  return mx(w, r, b);
}

/** Pole na wynik w najprostszej postaci. Zawsze trzy okienka, bo sam kształt pola zdradzałby, czy wynik jest większy od 1. */
export function resultField(label: string, n: number, d: number, step: number): InputField {
  const [a, b] = reduce(n, d);
  const [w, r] = wholeAndRest(a, b);
  return { kind: 'mixed', label, answer: [w, r, b], step, maybeWhole: true };
}

/** „Skróć ułamek” i „Zamień na liczbę mieszaną”: tylko te kroki, które są potrzebne. */
export function simplifySteps(n: number, d: number): InputStep[] {
  const steps: InputStep[] = [];
  const g = gcd(n, d), [a, b] = reduce(n, d);
  if (g > 1) steps.push({ label: 'Skróć ułamek', text: `${n} i ${d} dzielisz przez ${g}, czyli ${fr(n, d)} = ${fr(a, b)}.` });
  if (a > b) {
    const [w, r] = wholeAndRest(a, b);
    steps.push({ label: 'Zamień na liczbę mieszaną', text: `${a} : ${b} = ${w} reszta ${r}, więc ${fr(a, b)} = ${mx(w, r, b)}.` });
  }
  return steps;
}

/** Krok z najmniejszym wspólnym mianownikiem. */
export function commonDenominatorStep(denominators: number[]): InputStep {
  const common = denominators.reduce(lcm);
  const list = denominators.map(String);
  const through = `${list.slice(0, -1).map((d) => `przez ${d}`).join(', ')} i przez ${list.at(-1)}`;
  return { label: 'Znajdź wspólny mianownik', text: `Najmniejsza liczba, która dzieli się ${through}, to ${common}.` };
}

/** „12 : 4 = 3, więc 3/4 = 9/12.” albo informacja, że ułamek zostaje. */
export function expandText(n: number, d: number, common: number): string {
  if (d === common) return `${fr(n, d)} ma już mianownik ${common}, zostaje bez zmian.`;
  const k = common / d;
  return `${common} : ${d} = ${k}, więc ${fr(n, d)} = ${fr(n * k, common)}.`;
}

/** Mnożenie a/b · c/d: skracanie na krzyż, potem mnożenie. Zwraca kroki i wynik. */
export function multiplySteps([a, b]: Pair, [c, d]: Pair): { steps: InputStep[]; result: Pair } {
  const g1 = gcd(a, d), g2 = gcd(c, b);
  const pair = (x: number, y: number, g: number) => g > 1
    ? `${x} i ${y} dzielisz przez ${g}, czyli ${x} : ${g} = ${x / g} i ${y} : ${g} = ${y / g}.`
    : `${x} i ${y} nie mają wspólnego dzielnika większego od 1, zostają bez zmian.`;
  const crossText = g1 === 1 && g2 === 1
    ? `Ani ${a} i ${d}, ani ${c} i ${b} nie mają wspólnego dzielnika większego od 1. Tu nic nie skrócisz.`
    : `${pair(a, d, g1)} ${pair(c, b, g2)}`;
  const top: Pair = [a / g1, c / g2], bottom: Pair = [b / g2, d / g1];
  const result: Pair = [top[0] * top[1], bottom[0] * bottom[1]];
  return {
    steps: [
      { label: 'Skróć na krzyż', text: crossText },
      { label: 'Pomnóż', text: `${top[0]} · ${top[1]} = ${result[0]}, ${bottom[0]} · ${bottom[1]} = ${result[1]}. Wychodzi ${fr(...result)}.` },
    ],
    result,
  };
}

/** „2 1/4 = 9/4, bo 2 · 4 + 1 = 9.” */
export function improperText(w: number, r: number, d: number): string {
  return `${mx(w, r, d)} = ${fr(w * d + r, d)}, bo ${w} · ${d} + ${r} = ${w * d + r}.`;
}

export const digitsWord = (count: number) => `${count} ${plural(count, 'cyfra', 'cyfry', 'cyfr')}`;
export const zerosWord = (count: number) => `${count} ${plural(count, 'zero', 'zera', 'zer')}`;
