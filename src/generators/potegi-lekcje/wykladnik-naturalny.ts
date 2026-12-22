// Lekcja 1 działu „Potęgi i pierwiastki”. Specyfikacja: docs/content.md („Dział: Potęgi i pierwiastki”).
import { decimalText, normalizeDecimal } from '../../lib/decimal';
import { createRandom } from '../../lib/random';
import type { InputTask } from '../input-task';
import { coprimeBelow, improperText, resultField, SIMPLEST, simplifySteps } from '../ulamki-lekcje/shared';
import { big, drawUntil, factorsWord, fr, makeTask, multiplyChain, mx, numField, pick, powerField, product, type Pair } from './shared';

/** Poziom 1: wartość potęgi albo zapis mnożenia jako potęgi. */
export function level1(seed: number): InputTask {
  const type = 'potegi-l1-1', random = createRandom(seed), form = random.int(0, 9);
  if (form <= 2) {
    const [a, n] = drawUntil<Pair>(() => [random.int(2, 12), random.int(3, 7)], ([x, y]) => x !== y, [5, 4]);
    return makeTask(type, seed, `Zapisz w postaci potęgi: ${product(a, n)}.`, [powerField(a, n, 2)], [
      ['Znajdź podstawę', `Podstawa to liczba, którą mnożysz, czyli ${a}.`],
      ['Policz czynniki', `W tym mnożeniu jest ${factorsWord(n)}, więc wykładnik to ${n}.`],
      ['Zapisz potęgę', `${product(a, n)} = ${a}^${n}.`],
    ], `Na dole piszesz liczbę, którą mnożysz, a na górze liczbę czynników. Zapis ${n}^${a} znaczyłby, że mnożysz same ${n}.`);
  }
  if (form === 3) {
    const a = random.int(2, 20), zero = random.int(0, 1) === 0;
    return zero ? makeTask(type, seed, `Oblicz: ${a}^0.`, [numField(1, 0)], [
      ['Skorzystaj z umowy', `Każda liczba różna od zera podniesiona do potęgi 0 daje 1, więc ${a}^0 = 1.`],
    ], `Wynik to nie 0. Gdy wykładnik maleje o 1, dzielisz przez ${a}. Z ${a}^1 robi się więc ${a}^0 = ${a} : ${a} = 1.`)
      : makeTask(type, seed, `Oblicz: ${a}^1.`, [numField(a, 0)], [
        ['Policz czynniki', `Wykładnik 1 znaczy jeden czynnik, więc ${a}^1 = ${a}.`],
      ], `Wynik to nie 1. Liczbę 1 daje dopiero wykładnik 0, czyli ${a}^0 = 1.`);
  }
  const [a, n] = pick<Pair>(random, [[random.int(3, 15), 2], [random.int(3, 15), 2], [pick(random, [2, 3, 4, 5, 10]), 3], [2, random.int(4, 8)], [3, 4], [10, random.int(4, 6)]]);
  return makeTask(type, seed, `Oblicz: ${a}^${n}.`, [numField(a ** n, 1)], [
    ['Zapisz jako mnożenie', `Wykładnik ${n} znaczy, że mnożysz ${factorsWord(n)}. ${a}^${n} = ${product(a, n)}.`],
    ['Policz', multiplyChain(a, n)],
  ], `Nie mnożysz podstawy przez wykładnik. ${a} · ${n} = ${a * n}, a ${a}^${n} = ${big(a ** n)}.`);
}

/** Poziom 2: minus i nawias. */
export function level2(seed: number): InputTask {
  const type = 'potegi-l1-2', random = createRandom(seed), bracket = random.int(0, 1) === 0;
  const [a, n] = pick<Pair>(random, [[random.int(2, 10), 2], [random.int(2, 5), 3], [2, 4], [3, 4], [2, 5], [10, random.int(2, 4)], [1, random.int(5, 12)]]);
  const value = a ** n, even = n % 2 === 0, negative = !bracket || !even;
  const inside = `(−${a})^${n}`, outside = `−${a}^${n}`;
  return makeTask(type, seed, `Oblicz: ${bracket ? inside : outside}.`, [{ kind: 'int', label: 'Wynik', answer: negative ? -value : value, step: 2 }], bracket ? [
    ['Sprawdź, przy czym stoi wykładnik', `Wykładnik ${n} stoi przy nawiasie, a w nawiasie jest −${a}. Potęgujesz więc −${a}, razem z minusem.`],
    ['Ustal znak', `Mnożysz ${factorsWord(n)}, a każdy ma minus. ${n} to liczba ${even ? 'parzysta, więc wynik jest dodatni' : 'nieparzysta, więc wynik jest ujemny'}.`],
    ['Policz', `${a}^${n} = ${big(value)}, więc ${inside} = ${negative ? '−' : ''}${big(value)}.`],
  ] : [
    ['Sprawdź, przy czym stoi wykładnik', `Wykładnik ${n} stoi przy samej liczbie ${a}. Minusa nie potęgujesz.`],
    ['Policz potęgę', `${a}^${n} = ${big(value)}.`],
    ['Dopisz minus', `Minus zostaje przed wynikiem, więc ${outside} = −${big(value)}.`],
  ], even ? `Sprawdź, czy jest nawias. ${inside} = ${big(value)}, bo potęgujesz −${a}. ${outside} = −${big(value)}, bo potęgujesz samą liczbę ${a}.`
    : `Przy wykładniku nieparzystym ${inside} i ${outside} dają to samo, czyli −${big(value)}. Przy parzystym już nie, bo (−${a})^2 = ${a * a}, a −${a}^2 = −${a * a}.`);
}

/** Poziom 3: potęga ułamka zwykłego, dziesiętnego i liczby mieszanej. */
export function level3(seed: number): InputTask {
  const type = 'potegi-l1-3', random = createRandom(seed), form = random.int(0, 2);
  if (form === 0) {
    const n = random.int(2, 3), q = random.int(3, n === 2 ? 10 : 5);
    const p = drawUntil(() => coprimeBelow(random, q), (value) => value > 1, q - 1);
    return makeTask(type, seed, `Oblicz: (${fr(p, q)})^${n}.`, [{ kind: 'frac', label: 'Wynik', answer: [p ** n, q ** n], step: 1 }], [
      ['Zapisz jako mnożenie', `(${fr(p, q)})^${n} = ${product(fr(p, q), n)}.`],
      ['Pomnóż liczniki i mianowniki', `${product(p, n)} = ${p ** n} i ${product(q, n)} = ${q ** n}. Wychodzi ${fr(p ** n, q ** n)}.`],
    ], `Potęgujesz i licznik, i mianownik. Gdy podniesiesz sam licznik, wyjdzie ${fr(p ** n, q)}, a gdy sam mianownik, ${fr(p, q ** n)}.`);
  }
  if (form === 1) {
    const [tenths, n] = pick<Pair>(random, [[random.int(2, 9), 2], [random.int(2, 5), 3], [pick(random, [11, 12, 13, 15]), 2]]);
    const base = decimalText({ units: tenths, places: 1 }), raw = tenths ** n, result = decimalText(normalizeDecimal({ units: raw, places: n }));
    return makeTask(type, seed, `Oblicz: ${base}^${n}.`, [{ kind: 'dec', label: 'Wynik', answer: result, step: 1 }], [
      ['Policz bez przecinka', `${product(tenths, n)} = ${raw}.`],
      ['Wstaw przecinek', `Mnożysz ${factorsWord(n)}, a każdy ma jedną cyfrę po przecinku. Wynik ma więc ${n} cyfry po przecinku, czyli ${base}^${n} = ${result}.`],
    ], `Cyfry po przecinku liczysz ze wszystkich czynników. Gdyby w wyniku była tylko jedna, wyszłoby ${decimalText({ units: raw, places: 1 })}, a to za dużo.`);
  }
  const w = random.int(1, 3), d = random.int(2, 4), r = coprimeBelow(random, d), top = w * d + r;
  return makeTask(type, seed, `Oblicz: (${mx(w, r, d)})^2. ${SIMPLEST}`, [resultField('Wynik', top * top, d * d, 3)], [
    ['Zamień na ułamek niewłaściwy', improperText(w, r, d)],
    ['Podnieś do kwadratu', `(${fr(top, d)})^2 = ${fr(top, d)} · ${fr(top, d)} = ${fr(top * top, d * d)}.`],
    ...simplifySteps(top * top, d * d).map(({ label, text }): [string, string] => [label, text]),
  ], `Nie potęgujesz osobno całości i ułamka. Tak wyszłoby ${mx(w * w, r * r, d * d)}, a to za mało.`);
}

export const check: InputTask = makeTask('potegi-l1-sprawdz', 0, 'Oblicz (−2)^4 i −2^4.', [
  { kind: 'int', label: 'Z nawiasem', answer: 16, step: 0 }, { kind: 'int', label: 'Bez nawiasu', answer: -16, step: 1 },
], [
  ['Policz potęgę z nawiasem', 'Wykładnik stoi przy nawiasie, więc potęgujesz −2. (−2) · (−2) · (−2) · (−2) = 16.'],
  ['Policz potęgę bez nawiasu', 'Wykładnik stoi przy samej liczbie 2, więc 2^4 = 16, a minus zostaje przed wynikiem. −2^4 = −16.'],
], 'Te same cyfry, a wyniki 16 i −16. Zawsze sprawdź, przy czym stoi wykładnik.');
