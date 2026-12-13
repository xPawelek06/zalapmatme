// Lekcja 5 działu „Potęgi i pierwiastki”: kilka reguł w jednym działaniu.
import { createRandom } from '../../lib/random';
import type { InputTask } from '../input-task';
import { asPowerOf, big, drawUntil, makeTask, numField, ONE_POWER, type Pair, pick, powerField, product } from './shared';

/** Poziom 1: dwie reguły, na końcu wartość. */
export function level1(seed: number): InputTask {
  const type = 'potegi-l5-1', random = createRandom(seed), nested = random.int(0, 1) === 0;
  const [a, left] = pick<Pair>(random, [[2, random.int(3, 6)], [3, random.int(2, 4)], [5, random.int(2, 3)], [10, random.int(2, 4)], [7, 2]]);
  const value = a ** left, join = (x: number, y: number) => (nested ? x * y : x + y);
  const [m, n] = drawUntil<Pair>(() => [random.int(2, 6), random.int(2, 5)], ([x, y]) => join(x, y) - left >= 2, [6, 5]);
  const joined = join(m, n), k = joined - left;
  return makeTask(type, seed, `Oblicz: ${nested ? `(${a}^${m})^${n}` : `${a}^${m} · ${a}^${n}`} : ${a}^${k}.`, [numField(value, 2)], [
    nested ? ['Policz potęgę potęgi', `${m} · ${n} = ${joined}, więc (${a}^${m})^${n} = ${a}^${joined}.`]
      : ['Pomnóż potęgi', `${m} + ${n} = ${joined}, więc ${a}^${m} · ${a}^${n} = ${a}^${joined}.`],
    ['Podziel potęgi', `${joined} − ${k} = ${left}, więc ${a}^${joined} : ${a}^${k} = ${a}^${left}.`],
    ['Policz wartość', `${a}^${left} = ${product(a, left)} = ${big(value)}.`],
  ], `Polecenie każe obliczyć, więc ${a}^${left} to jeszcze nie koniec. Wartość to ${big(value)}, a nie ${a} · ${left} = ${a * left}.`);
}

/** Poziom 2: trzy działania na potęgach tej samej liczby. */
export function level2(seed: number): InputTask {
  const type = 'potegi-l5-2', random = createRandom(seed), a = random.int(2, 10);
  const { m, n, k, p } = drawUntil(() => ({ m: random.int(2, 6), n: random.int(2, 4), k: random.int(2, 8), p: random.int(2, 9) }), (v) => v.m * v.n - v.k - v.p >= 2, { m: 5, n: 3, k: 4, p: 6 });
  const inner = m * n, first: [string, string] = ['Policz potęgę potęgi', `${m} · ${n} = ${inner}, więc (${a}^${m})^${n} = ${a}^${inner}.`];
  if (random.int(0, 1) === 0) return makeTask(type, seed, `${ONE_POWER} (${a}^${m})^${n} · ${a}^${k} : ${a}^${p}.`, [powerField(a, inner + k - p, 2)], [first,
    ['Pomnóż', `${inner} + ${k} = ${inner + k}, więc ${a}^${inner} · ${a}^${k} = ${a}^${inner + k}.`],
    ['Podziel', `${inner + k} − ${p} = ${inner + k - p}, więc ${a}^${inner + k} : ${a}^${p} = ${a}^${inner + k - p}.`],
  ], `Wykładnik ${n} za nawiasem dotyczy tylko ${a}^${m}. Do ${a}^${k} już go nie stosujesz.`);
  return makeTask(type, seed, `${ONE_POWER} (${a}^${m})^${n} : (${a}^${k} · ${a}^${p}).`, [powerField(a, inner - k - p, 2)], [first,
    ['Policz drugi nawias', `${k} + ${p} = ${k + p}, więc ${a}^${k} · ${a}^${p} = ${a}^${k + p}.`],
    ['Podziel', `${inner} − ${k + p} = ${inner - k - p}, więc ${a}^${inner} : ${a}^${k + p} = ${a}^${inner - k - p}.`],
  ], `Dzielisz przez cały nawias, więc od ${inner} odejmujesz i ${k}, i ${p}. Nie tylko ${k}.`);
}

/** [podstawa, pierwsza liczba, jej wykładnik, druga liczba, jej wykładnik] */
const MIXED: [number, number, number, number, number][] = [[2, 4, 2, 8, 3], [2, 8, 3, 4, 2], [2, 16, 4, 8, 3], [3, 9, 2, 27, 3], [3, 27, 3, 9, 2], [2, 16, 4, 4, 2]];

/** Poziom 3: różne podstawy, suma potęg, kolejność działań. */
export function level3(seed: number): InputTask {
  const type = 'potegi-l5-3', random = createRandom(seed), form = random.int(0, 3);
  if (form === 0) {
    const [base, x, ex, y, ey] = pick(random, MIXED);
    const { m, k, n } = drawUntil(() => ({ m: random.int(2, 6), k: random.int(2, 6), n: random.int(2, 4) }), (v) => ex * v.m + v.k - ey * v.n >= 2, { m: 5, k: 4, n: 2 });
    const first = ex * m, last = ey * n, total = first + k - last;
    return makeTask(type, seed, asPowerOf(base, `${x}^${m} · ${base}^${k} : ${y}^${n}`), [powerField(base, total, 2, true)], [
      ['Zamień pierwszą podstawę', `${x} = ${base}^${ex}, więc ${x}^${m} = (${base}^${ex})^${m} = ${base}^${first}.`],
      ['Zamień ostatnią podstawę', `${y} = ${base}^${ey}, więc ${y}^${n} = (${base}^${ey})^${n} = ${base}^${last}.`],
      ['Pomnóż i podziel', `${first} + ${k} − ${last} = ${total}, więc wynik to ${base}^${total}.`],
    ], `Wykładników ${m}, ${k} i ${n} nie łączysz od razu, bo podstawy są różne. Najpierw wszędzie musi być podstawa ${base}.`);
  }
  if (form === 1) {
    const a = random.int(2, 4), n = random.int(3, 9), sum = Array.from({ length: a }, () => `${a}^${n}`).join(' + ');
    return makeTask(type, seed, `${ONE_POWER} ${sum}.`, [powerField(a, n + 1, 1)], [
      ['Zapisz sumę jako mnożenie', `Dodajesz ${a} takie same liczby, więc ${sum} = ${a} · ${a}^${n}.`],
      ['Dodaj wykładniki', `${a} = ${a}^1 i 1 + ${n} = ${n + 1}, więc ${a} · ${a}^${n} = ${a}^${n + 1}.`],
    ], `Przy dodawaniu potęg nie dodajesz wykładników. Gdy to zrobisz, wyjdzie ${a}^${a * n}, a to dużo większa liczba niż ${a}^${n + 1}.`);
  }
  if (form === 2) {
    const a = random.int(2, 5), m = random.int(2, 3), n = m + 1, minus = random.int(0, 1) === 0;
    const x = a ** m, y = a ** n, value = minus ? y - x : x + y, text = minus ? `${a}^${n} − ${a}^${m}` : `${a}^${m} + ${a}^${n}`;
    return makeTask(type, seed, `Oblicz: ${text}.`, [numField(value, 1)], [
      ['Policz każdą potęgę', `${a}^${m} = ${x} i ${a}^${n} = ${y}.`],
      [minus ? 'Odejmij' : 'Dodaj', minus ? `${y} − ${x} = ${value}.` : `${x} + ${y} = ${value}.`],
    ], minus ? `Przy odejmowaniu potęg nie odejmujesz wykładników. ${a}^${n} : ${a}^${m} = ${a}, a ${text} = ${value}.`
      : `Przy dodawaniu potęg nie dodajesz wykładników. ${a}^${m + n} = ${big(a ** (m + n))}, a ${text} = ${value}.`);
  }
  const a = pick(random, [2, 3]), left = random.int(2, 3);
  const [m, n] = drawUntil<Pair>(() => [random.int(2, 4), random.int(2, 3)], ([x, y]) => x * y - left >= 2, [3, 2]), inner = m * n, k = inner - left;
  const start = random.int(2, 9), times = random.int(2, 5), value = a ** left, total = start + times * value;
  return makeTask(type, seed, `Oblicz: ${start} + ${times} · (${a}^${m})^${n} : ${a}^${k}.`, [numField(total, 3)], [
    ['Policz potęgę potęgi', `${m} · ${n} = ${inner}, więc (${a}^${m})^${n} = ${a}^${inner}.`],
    ['Podziel potęgi', `${inner} − ${k} = ${left}, więc ${a}^${inner} : ${a}^${k} = ${a}^${left} = ${value}.`],
    ['Pomnóż', `${times} · ${value} = ${times * value}.`],
    ['Dodaj', `${start} + ${times * value} = ${total}.`],
  ], `Dodawanie jest na końcu. Gdy zaczniesz od ${start} + ${times} = ${start + times}, wyjdzie ${(start + times) * value} zamiast ${total}.`);
}

export const check: InputTask = makeTask('potegi-l5-sprawdz', 0, 'Zapisz (3^2)^4 · 3^5 : 3^10 w postaci jednej potęgi i oblicz jej wartość.', [
  { kind: 'power', label: 'Jedna potęga', answer: [3, 3], step: 2 }, numField(27, 3, 'Wartość'),
], [
  ['Policz potęgę potęgi', '2 · 4 = 8, więc (3^2)^4 = 3^8.'],
  ['Pomnóż', '8 + 5 = 13, więc 3^8 · 3^5 = 3^13.'],
  ['Podziel', '13 − 10 = 3, więc 3^13 : 3^10 = 3^3.'],
  ['Policz wartość', '3^3 = 3 · 3 · 3 = 27.'],
], 'Trzy działania, trzy różne reguły. Wykładniki najpierw mnożysz, potem dodajesz, a na końcu odejmujesz. Podstawa 3 cały czas zostaje.');
