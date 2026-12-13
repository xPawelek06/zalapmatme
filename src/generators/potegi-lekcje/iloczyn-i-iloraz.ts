// Lekcja 2 działu „Potęgi i pierwiastki”: mnożenie i dzielenie potęg o tej samej podstawie.
import { createRandom } from '../../lib/random';
import type { InputTask } from '../input-task';
import { asPowerOf, drawUntil, factorsWord, HIDDEN_POWERS, makeTask, numField, ONE_POWER, type Pair, pick, powerField, product } from './shared';

/** Poziom 1: iloczyn. */
export function level1(seed: number): InputTask {
  const random = createRandom(seed), a = random.int(2, 12);
  const [m, n] = drawUntil<Pair>(() => [random.int(2, 9), random.int(2, 9)], ([x, y]) => x * y !== x + y, [4, 3]);
  return makeTask('potegi-l2-1', seed, `${ONE_POWER} ${a}^${m} · ${a}^${n}.`, [powerField(a, m + n, 1)], [
    ['Sprawdź podstawy', `Obie potęgi mają podstawę ${a}, więc wystarczy policzyć czynniki.`],
    ['Dodaj wykładniki', `${factorsWord(m)} i jeszcze ${n} to razem ${m} + ${n} = ${m + n}.`],
    ['Zapisz potęgę', `${a}^${m} · ${a}^${n} = ${a}^${m + n}.`],
  ], `Wykładniki dodajesz, nie mnożysz. ${m} · ${n} = ${m * n}, a ${a}^${m * n} to zupełnie inna liczba niż ${a}^${m + n}.`);
}

/** Poziom 2: iloraz i niewidoczny wykładnik 1. */
export function level2(seed: number): InputTask {
  const type = 'potegi-l2-2', random = createRandom(seed), a = random.int(2, 12);
  if (random.int(0, 2) === 0) {
    const m = random.int(4, 12), divide = random.int(0, 1) === 0, k = divide ? m - 1 : m + 1, op = divide ? ':' : '·';
    return makeTask(type, seed, `${ONE_POWER} ${a}^${m} ${op} ${a}.`, [powerField(a, k, 1)], [
      ['Dopisz wykładnik 1', `Samo ${a} to ${a}^1.`],
      [divide ? 'Odejmij wykładniki' : 'Dodaj wykładniki', `${m} ${divide ? '−' : '+'} 1 = ${k}.`],
      ['Zapisz potęgę', `${a}^${m} ${op} ${a} = ${a}^${k}.`],
    ], `Liczba bez wykładnika ma wykładnik 1, a nie 0. Z wykładnikiem 0 zostałoby ${a}^${m}, jakby nic się nie zmieniło.`);
  }
  const n = random.int(2, 8), k = random.int(2, 8), m = n + k;
  return makeTask(type, seed, `${ONE_POWER} ${a}^${m} : ${a}^${n}.`, [powerField(a, k, 1)], [
    ['Sprawdź podstawy', `Obie potęgi mają podstawę ${a}.`],
    ['Odejmij wykładniki', `W pierwszej potędze jest ${factorsWord(m)}, a dzielenie usuwa ${n}. ${m} − ${n} = ${k}.`],
    ['Zapisz potęgę', `${a}^${m} : ${a}^${n} = ${a}^${k}.`],
  ], m % n === 0 && m / n !== k ? `Wykładniki odejmujesz, nie dzielisz. ${m} : ${n} = ${m / n}, a ${a}^${m / n} to inna liczba niż ${a}^${k}.`
    : `Podstawa się nie zmienia. Gdy podzielisz też ${a} przez ${a}, wyjdzie 1^${k}, czyli 1.`);
}

/** Poziom 3: brakujący wykładnik, trzy potęgi, liczba ukryta jako potęga. */
export function level3(seed: number): InputTask {
  const type = 'potegi-l2-3', random = createRandom(seed), form = random.int(0, 2), a = random.int(2, 10);
  if (form === 0) {
    const multiply = random.int(0, 1) === 0, m = multiply ? random.int(2, 8) : random.int(7, 14), x = multiply ? random.int(2, 8) : random.int(2, 5);
    const total = multiply ? m + x : m - x, op = multiply ? '·' : ':', sign = multiply ? '+' : '−';
    return makeTask(type, seed, `Jaką liczbę trzeba wpisać w miejsce □, żeby równość była prawdziwa? ${a}^${m} ${op} ${a}^□ = ${a}^${total}`, [numField(x, 1, 'Liczba w miejscu □')], [
      ['Zapisz działanie na wykładnikach', `Podstawy są takie same, więc ${m} ${sign} □ = ${total}.`],
      ['Policz brakującą liczbę', multiply ? `${total} − ${m} = ${x}.` : `${m} − ${total} = ${x}.`],
      ['Sprawdź', `${a}^${m} ${op} ${a}^${x} = ${a}^${total}. Zgadza się.`],
    ], multiply ? `Przy mnożeniu potęg wykładniki się dodają. Szukasz więc liczby, którą dodajesz do ${m}, a nie takiej, przez którą mnożysz ${m}.`
      : `Przy dzieleniu potęg wykładniki się odejmują. Szukasz więc liczby, którą odejmujesz od ${m}, a nie takiej, przez którą dzielisz ${m}.`);
  }
  if (form === 1) {
    const m = random.int(2, 8), n = random.int(2, 8), k = random.int(2, m + n - 2), left = m + n - k;
    return makeTask(type, seed, `${ONE_POWER} ${a}^${m} · ${a}^${n} : ${a}^${k}.`, [powerField(a, left, 1)], [
      ['Pomnóż pierwsze dwie potęgi', `${m} + ${n} = ${m + n}, więc ${a}^${m} · ${a}^${n} = ${a}^${m + n}.`],
      ['Podziel', `${m + n} − ${k} = ${left}, więc ${a}^${m + n} : ${a}^${k} = ${a}^${left}.`],
    ], `Ostatniego wykładnika nie dodajesz, bo przed ${a}^${k} stoi dzielenie. Razem ${m} + ${n} − ${k} = ${left}.`);
  }
  const [value, base, e] = pick(random, HIDDEN_POWERS), divide = random.int(0, 1) === 0, n = divide ? random.int(e + 2, e + 7) : random.int(2, 8);
  const k = divide ? n - e : n + e;
  return makeTask(type, seed, asPowerOf(base, divide ? `${base}^${n} : ${value}` : `${value} · ${base}^${n}`), [powerField(base, k, 1, true)], [
    [`Zapisz ${value} jako potęgę`, `${value} = ${product(base, e)} = ${base}^${e}.`],
    [divide ? 'Odejmij wykładniki' : 'Dodaj wykładniki', divide ? `${n} − ${e} = ${k}, więc ${base}^${n} : ${base}^${e} = ${base}^${k}.` : `${e} + ${n} = ${k}, więc ${base}^${e} · ${base}^${n} = ${base}^${k}.`],
  ], `Podstawy ${value} i ${base} są różne, więc reguły jeszcze nie użyjesz. Najpierw zapisz ${value} jako potęgę liczby ${base}.`);
}

export const check: InputTask = makeTask('potegi-l2-sprawdz', 0, 'Zapisz w postaci jednej potęgi 5^6 · 5^2 oraz 5^6 : 5^2.', [
  { kind: 'power', label: 'Iloczyn', answer: [5, 8], step: 0 }, { kind: 'power', label: 'Iloraz', answer: [5, 4], step: 1 },
], [
  ['Iloczyn', 'Dodajesz wykładniki. 6 + 2 = 8, więc 5^6 · 5^2 = 5^8.'],
  ['Iloraz', 'Odejmujesz wykładniki. 6 − 2 = 4, więc 5^6 : 5^2 = 5^4.'],
], 'Podstawa 5 zostaje w obu wynikach. Zmienia się tylko wykładnik.');
