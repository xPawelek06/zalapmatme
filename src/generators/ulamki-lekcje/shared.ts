// Wspólne części generatorów lekcji działu Ułamki: losowanie, zapis i powtarzające się kroki.
import { gcd, lcm } from '../../lib/fraction';
import { decimalText, padDecimal, type Decimal } from '../../lib/decimal';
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

/** Mianowniki, które zdarzają się przy metrach, kilogramach i litrach (bez siódmych czy jedenastych części). */
export const MEASURE_DENOMINATORS = [2, 4, 5, 8, 10];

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

/** Zapis w kolorach do pola line: licznik fioletowy, mianownik zielony, całości niebieskie. */
export const cf = (n: number | string, d: number | string) => `{{*${n}/${d}}}`;
export const cm = (w: number, n: number, d: number) => `{{*${w} ${n}/${d}}}`;
/** Licznik i mianownik mnożone (·) albo dzielone (:) przez tę samą liczbę k. */
export const cfBy = (n: number, d: number, op: '·' | ':', k: number) => `{{*${n} ${op} [k3|${k}]|${d} ${op} [k3|${k}]}}`;

/** Ułamek niewłaściwy na liczbę mieszaną. Dwa kroki: dzielenie z resztą i zapis. */
export function mixedSteps(a: number, b: number): InputStep[] {
  const [w, r] = wholeAndRest(a, b);
  return [
    { label: 'Podziel licznik przez mianownik', text: `${a} : ${b} = ${w} reszta ${r}, bo ${w} · ${b} = ${w * b} i ${a} − ${w * b} = ${r}.`, line: `[k1|${a}] : [k2|${b}] = [k4|${w}] reszta [k1|${r}]` },
    { label: 'Zapisz liczbę mieszaną', text: `Wynik dzielenia ${w} to część całkowita. Reszta ${r} to nowy licznik. Mianownik ${b} zostaje. Wychodzi ${fr(a, b)} = ${mx(w, r, b)}.`, line: `${cf(a, b)} = ${cm(w, r, b)}` },
  ];
}

/** Skracanie przez podany wspólny dzielnik g, jeden krok. */
export function reduceStep(n: number, d: number, g: number, label = 'Skróć ułamek'): InputStep {
  return { label, text: `Licznik i mianownik dzielisz przez ${g}. ${n} : ${g} = ${n / g} i ${d} : ${g} = ${d / g}, więc ${fr(n, d)} = ${fr(n / g, d / g)}.`, line: `${cf(n, d)} = ${cfBy(n, d, ':', g)} = ${cf(n / g, d / g)}` };
}

/** Skracanie i zamiana na liczbę mieszaną: tylko te kroki, które są potrzebne. */
export function simplifySteps(n: number, d: number): InputStep[] {
  const steps: InputStep[] = [];
  const g = gcd(n, d), [a, b] = reduce(n, d);
  if (g > 1) steps.push(
    { label: 'Znajdź, przez co skrócić', text: `Największa liczba, przez którą dzielą się bez reszty ${n} i ${d}, to ${g}. To ich NWD.`, line: `NWD([k1|${n}], [k2|${d}]) = [k3|${g}]` },
    reduceStep(n, d, g));
  return a > b && b > 1 ? [...steps, ...mixedSteps(a, b)] : steps;
}

/** Najmniejszy wspólny mianownik: wielokrotności, potem NWW. Dwa kroki. */
export function commonDenominatorSteps(denominators: number[]): InputStep[] {
  const common = denominators.reduce(lcm), different = [...new Set(denominators)];
  const through = `${different.slice(0, -1).map((d) => `przez ${d}`).join(', ')} i przez ${different.at(-1)}`;
  const multiples = (d: number) => Array.from({ length: common / d }, (_, i) => d * (i + 1));
  return [
    { label: 'Wypisz wielokrotności mianowników', text: `Wielokrotność liczby to wynik mnożenia jej przez 1, 2, 3 i tak dalej. ${different.map((d) => `Wielokrotności ${d} to ${multiples(d).join(', ')}…`).join(' ')}`,
      line: different.map((d) => `${multiples(d).slice(0, -1).map((value) => `${value}, `).join('')}[k3|${common}]`).join(' oraz ') },
    { label: 'Wybierz najmniejszą wspólną', text: `Najmniejsza liczba, która dzieli się ${through}, to ${common}. To najmniejsza wspólna wielokrotność, w skrócie NWW. Będzie wspólnym mianownikiem.`,
      line: `NWW(${different.map((d) => `[k2|${d}]`).join(', ')}) = [k3|${common}]` },
  ];
}

/** Rozszerzenie jednego ułamka do podanego mianownika albo informacja, że ułamek zostaje. */
export function expandStep(label: string, n: number, d: number, common: number): InputStep {
  if (d === common) return { label, text: `${fr(n, d)} ma już mianownik ${common}, zostaje bez zmian.`, line: cf(n, d) };
  const k = common / d;
  return { label, text: `${common} : ${d} = ${k}, więc licznik i mianownik mnożysz przez ${k}. ${n} · ${k} = ${n * k} i ${d} · ${k} = ${common}. Wychodzi ${fr(n, d)} = ${fr(n * k, common)}.`, line: `${cf(n, d)} = ${cfBy(n, d, '·', k)} = ${cf(n * k, common)}` };
}

/** Mnożenie a/b · c/d: skracanie na krzyż (każda para osobno), potem mnożenie. Zwraca kroki i wynik. */
export function multiplySteps([a, b]: Pair, [c, d]: Pair): { steps: InputStep[]; result: Pair } {
  const g1 = gcd(a, d), g2 = gcd(c, b);
  const top: Pair = [a / g1, c / g2], bottom: Pair = [b / g2, d / g1];
  const result: Pair = [top[0] * top[1], bottom[0] * bottom[1]];
  const steps: InputStep[] = [];
  if (g1 === 1 && g2 === 1) steps.push({ label: 'Sprawdź, czy da się skrócić na krzyż', text: `${a} i ${d} nie mają wspólnego dzielnika większego od 1. ${c} i ${b} nie mają wspólnego dzielnika większego od 1. Nic nie skracasz.`, line: `{{[k1|${a}]/[k2|${b}]}} · {{[k2|${c}]/[k1|${d}]}}` });
  if (g1 > 1) steps.push({ label: 'Skróć pierwszy licznik z drugim mianownikiem', text: `${a} i ${d} dzielisz przez ${g1}, czyli ${a} : ${g1} = ${top[0]} i ${d} : ${g1} = ${bottom[1]}.`, line: `{{[k1|${a}]/${b}}} · {{${c}/[k1|${d}]}} = {{[k1|${top[0]}]/${b}}} · {{${c}/[k1|${bottom[1]}]}}` });
  if (g2 > 1) steps.push({ label: 'Skróć drugi licznik z pierwszym mianownikiem', text: `${c} i ${b} dzielisz przez ${g2}, czyli ${c} : ${g2} = ${top[1]} i ${b} : ${g2} = ${bottom[0]}.`, line: `{{${top[0]}/[k2|${b}]}} · {{[k2|${c}]/${bottom[1]}}} = {{${top[0]}/[k2|${bottom[0]}]}} · {{[k2|${top[1]}]/${bottom[1]}}}` });
  steps.push({ label: 'Pomnóż', text: `Licznik mnożysz przez licznik: ${top[0]} · ${top[1]} = ${result[0]}. Mianownik mnożysz przez mianownik: ${bottom[0]} · ${bottom[1]} = ${result[1]}. Wychodzi ${fr(...result)}.`, line: `{{*${top[0]} · ${top[1]}|${bottom[0]} · ${bottom[1]}}} = ${cf(...result)}` });
  return { steps, result };
}

/** Liczba mieszana na ułamek niewłaściwy, jeden krok (powtórka z lekcji 2). */
export function improperStep(w: number, r: number, d: number, label = 'Zamień na ułamek niewłaściwy'): InputStep {
  const n = w * d + r;
  return { label, text: `Mnożysz całości przez mianownik i dodajesz licznik. ${w} · ${d} = ${w * d}, a ${w * d} + ${r} = ${n}. Mianownik ${d} zostaje, więc ${mx(w, r, d)} = ${fr(n, d)}.`, line: `${cm(w, r, d)} = {{*[k4|${w}] · [k2|${d}] + ${r}|${d}}} = ${cf(n, d)}` };
}

/** „2 1/4 = 9/4, bo 2 · 4 + 1 = 9.” */
export function improperText(w: number, r: number, d: number): string {
  return `${mx(w, r, d)} = ${fr(w * d + r, d)}, bo ${w} · ${d} + ${r} = ${w * d + r}.`;
}

/** To samo w trzech małych krokach (lekcja 2). */
export function improperSteps(w: number, r: number, d: number): InputStep[] {
  const n = w * d + r;
  return [
    { label: 'Zamień całości na części', text: `Mianownik to ${d}, więc jedna całość ma ${d} ${plural(d, 'część', 'części', 'części')}. Całości masz ${w}, więc liczysz ${w} · ${d} = ${w * d}.`, line: `[k4|${w}] · [k2|${d}] = ${w * d}` },
    { label: 'Dodaj licznik', text: `W części ułamkowej licznik to ${r}. Dodajesz go: ${w * d} + ${r} = ${n}. To nowy licznik.`, line: `${w * d} + [k1|${r}] = [k1|${n}]` },
    { label: 'Zapisz ułamek', text: `Wielkość części się nie zmieniła, więc mianownik ${d} zostaje. Wychodzi ${mx(w, r, d)} = ${fr(n, d)}.`, line: `${cm(w, r, d)} = ${cf(n, d)}` },
  ];
}

export const digitsWord = (count: number) => `${count} ${plural(count, 'cyfra', 'cyfry', 'cyfr')}`;
export const zerosWord = (count: number) => `${count} ${plural(count, 'zero', 'zera', 'zer')}`;

/** Rachunek w słupku: przecinek pod przecinkiem, dopisane zera na zielono (HTML do pola picture). */
export function columnPicture(a: Decimal, op: '+' | '−', b: Decimal): string {
  const places = Math.max(a.places, b.places);
  const units = (value: Decimal) => padDecimal(value, places).units;
  const result = decimalText({ units: op === '+' ? units(a) + units(b) : units(a) - units(b), places });
  const width = Math.max(result.length, ...[a, b].map((value) => decimalText(padDecimal(value, places)).length));
  const row = (value: Decimal) => {
    const full = decimalText(padDecimal(value, places)), added = value.places < places ? places - value.places : 0;
    const whole = full.slice(0, full.length - added);
    return ' '.repeat(width - full.length) + (added ? `${whole}<b>${full.slice(-added)}</b>` : full);
  };
  return `<pre>  ${row(a)}\n${op} ${row(b)}\n${'─'.repeat(width + 2)}\n  ${result.padStart(width)}</pre>`;
}
