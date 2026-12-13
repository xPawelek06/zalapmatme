// Lekcja 4 działu „Potęgi i pierwiastki”: potęgi o tym samym wykładniku.
import { createRandom } from '../../lib/random';
import type { InputTask } from '../input-task';
import { big, drawUntil, makeTask, numField, ONE_POWER, type Pair, pick, powerField } from './shared';

/** Poziom 1: jedna potęga z iloczynu albo ilorazu. */
export function level1(seed: number): InputTask {
  const random = createRandom(seed), n = random.int(3, 9), divide = random.int(0, 1) === 0;
  const [x, y] = drawUntil<Pair>(() => [random.int(2, 9), random.int(2, 9)], ([p, q]) => p !== q, [2, 3]);
  const a = divide ? x * y : x, result = divide ? x : x * y, op = divide ? ':' : '·';
  return makeTask('potegi-l4-1', seed, `${ONE_POWER} ${a}^${n} ${op} ${y}^${n}.`, [powerField(result, n, 1)], [
    ['Sprawdź wykładniki', `Obie potęgi mają wykładnik ${n}, więc możesz działać na podstawach.`],
    [divide ? 'Podziel podstawy' : 'Pomnóż podstawy', `${a} ${op} ${y} = ${result}.`],
    ['Zapisz potęgę', `${a}^${n} ${op} ${y}^${n} = (${a} ${op} ${y})^${n} = ${result}^${n}.`],
  ], `Wykładnik ${n} zostaje bez zmian. Wykładniki ${divide ? 'odejmujesz' : 'dodajesz'} tylko przy takich samych podstawach, a tu masz ${a} i ${y}.`);
}

/** [a, b, n]: a · b to okrągła liczba, więc (a · b)^n liczy się w pamięci. */
const PRODUCTS: [number, number, number][] = [[2, 5, 3], [5, 2, 4], [2, 5, 5], [5, 2, 6], [4, 25, 2], [25, 4, 3], [20, 5, 2], [5, 20, 3], [50, 2, 3], [4, 5, 3], [5, 6, 3], [15, 2, 3], [8, 125, 2], [5, 4, 4]];

/** Poziom 2: policz wartość, łącząc podstawy. */
export function level2(seed: number): InputTask {
  const random = createRandom(seed), divide = random.int(0, 1) === 0;
  const quotient = pick(random, [2, 3, 4, 5, 10]), b0 = random.int(3, 15), n0 = random.int(2, quotient === 2 ? 5 : 3);
  const [a, b, n] = divide ? [quotient * b0, b0, n0] : pick(random, PRODUCTS);
  const joined = divide ? quotient : a * b, op = divide ? ':' : '·', value = joined ** n;
  return makeTask('potegi-l4-2', seed, `Oblicz: ${a}^${n} ${op} ${b}^${n}.`, [numField(value, 1)], [
    ['Połącz w jedną potęgę', `Wykładnik jest ten sam, więc ${a}^${n} ${op} ${b}^${n} = (${a} ${op} ${b})^${n} = ${joined}^${n}.`],
    ['Policz', `${joined}^${n} = ${big(value)}.`],
  ], divide ? `Wykładnik ${n} zostaje bez zmian. Gdy odejmiesz ${n} − ${n} = 0, wyjdzie ${joined}^0 = 1, a to za mało.`
    : `Wykładnik ${n} zostaje bez zmian. Gdy dodasz ${n} + ${n} = ${2 * n}, wyjdzie ${joined}^${2 * n}, a to dużo za dużo.`);
}

/** Poziom 3: potęga iloczynu z potęgą w środku albo różne wykładniki przy 2 i 5. */
export function level3(seed: number): InputTask {
  const type = 'potegi-l4-3', random = createRandom(seed);
  if (random.int(0, 1) === 0) {
    const [a, b] = pick<Pair>(random, [[2, 3], [2, 5], [3, 5], [2, 7], [3, 7], [5, 7], [3, 10], [2, 11]]);
    const [m, k, n] = drawUntil<[number, number, number]>(() => [random.int(1, 4), random.int(2, 5), random.int(2, 5)], ([x, y]) => x !== y, [1, 3, 4]);
    const left = m === 1 ? String(a) : `${a}^${m}`;
    return makeTask(type, seed, `Zapisz (${left} · ${b}^${k})^${n} jako iloczyn potęg liczb ${a} i ${b}. Podaj ich wykładniki.`, [
      numField(m * n, 0, `Wykładnik przy ${a}`), numField(k * n, 1, `Wykładnik przy ${b}`),
    ], [
      ['Podnieś do potęgi pierwszy czynnik', m === 1 ? `Samo ${a} to ${a}^1, więc po podniesieniu do potęgi ${n} masz ${a}^${n}.` : `${m} · ${n} = ${m * n}, więc (${left})^${n} = ${a}^${m * n}.`],
      ['Podnieś do potęgi drugi czynnik', `${k} · ${n} = ${k * n}, więc (${b}^${k})^${n} = ${b}^${k * n}.`],
      ['Zapisz iloczyn', `(${left} · ${b}^${k})^${n} = ${a}^${m * n} · ${b}^${k * n}.`],
    ], `Do potęgi ${n} podnosisz oba czynniki z nawiasu, i ${left}, i ${b}^${k}. Nie tylko ten ostatni.`);
  }
  const common = random.int(2, 4), extra = random.int(1, 3), two = random.int(0, 1) === 0, larger = common + extra;
  const [a, b] = two ? [2, 5] : [5, 2], rest = a ** extra, tail = extra === 1 ? String(a) : `${a}^${extra}`, tens = 10 ** common, value = tens * rest;
  return makeTask(type, seed, `Oblicz: ${two ? `2^${larger} · 5^${common}` : `2^${common} · 5^${larger}`}.`, [numField(value, 2)], [
    ['Rozdziel potęgę z większym wykładnikiem', `${common} + ${extra} = ${larger}, więc ${a}^${larger} = ${a}^${common} · ${tail}.`],
    ['Połącz potęgi z tym samym wykładnikiem', `${a}^${common} · ${b}^${common} = 10^${common} = ${big(tens)}.`],
    ['Pomnóż przez to, co zostało', `${extra === 1 ? `Została liczba ${a}, więc` : `Zostało ${tail} = ${rest}, więc`} ${big(tens)} · ${rest} = ${big(value)}.`],
  ], `Wykładniki są różne, więc całość to nie 10^${larger}. Łączysz tylko ${a}^${common} z ${b}^${common}, a reszta, czyli ${tail}, zostaje osobno.`);
}

export const check: InputTask = makeTask('potegi-l4-sprawdz', 0, 'Zapisz 4^7 · 3^7 w postaci jednej potęgi i oblicz 30^3 : 3^3.', [
  { kind: 'power', label: 'Jedna potęga', answer: [12, 7], step: 0 }, numField(1000, 1),
], [
  ['Połącz podstawy', 'Wykładnik 7 jest ten sam, więc 4^7 · 3^7 = (4 · 3)^7 = 12^7.'],
  ['Podziel podstawy i policz', '30^3 : 3^3 = (30 : 3)^3 = 10^3 = 1000.'],
], 'Gdy wykładniki są takie same, zmienia się podstawa, a wykładniki 7 i 3 zostają. Gdy takie same są podstawy, jest na odwrót.');
