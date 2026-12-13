// Lekcja 7 działu „Potęgi i pierwiastki”: pierwiastek kwadratowy i sześcienny, szacowanie.
import { decimalText } from '../../lib/decimal';
import { createRandom } from '../../lib/random';
import type { InputTask } from '../input-task';
import { coprimeBelow } from '../ulamki-lekcje/shared';
import { drawUntil, fr, makeTask, numField, pick, primeFactors, product } from './shared';

/** Poziom 1: √ z kwadratów do 400 i ∛ z sześcianów do 1000. */
export function level1(seed: number): InputTask {
  const type = 'potegi-l7-1', random = createRandom(seed);
  if (random.int(0, 4) < 3) {
    const a = random.int(0, 4) === 0 ? 10 * random.int(3, 10) : random.int(3, 20), n = a * a;
    return makeTask(type, seed, `Oblicz: √${n}.`, [numField(a, 1)], [
      ['Nazwij, czego szukasz', `Szukasz liczby nieujemnej, która podniesiona do kwadratu daje ${n}.`],
      ['Znajdź liczbę i sprawdź', `${a} · ${a} = ${n}, więc √${n} = ${a}.`],
    ], n % 2 === 0 ? `Pierwiastek to nie połowa. ${n} : 2 = ${n / 2}, a szukasz liczby, która razy ona sama daje ${n}.`
      : `√${n} to ${a}, a nie −${a}. Kwadrat liczby −${a} też jest równy ${n}, ale pierwiastek kwadratowy jest z umowy nieujemny.`);
  }
  const a = random.int(2, 10), n = a ** 3, factors = primeFactors(n), group = primeFactors(a);
  const grouped: [string, string][] = group.length === 1 ? [] : [['Ułóż trzy jednakowe grupy', `${n} = ${product(`(${group.join(' · ')})`, 3)} = ${product(a, 3)}.`]];
  return makeTask(type, seed, `Oblicz: ∛${n}.`, [numField(a, 1 + grouped.length)], [
    ['Rozłóż na czynniki pierwsze', `${n} = ${factors.join(' · ')}.`],
    ...grouped,
    ['Zapisz jako sześcian', `${n} = ${a}^3, więc ∛${n} = ${a}.`],
  ], n % 3 === 0 ? `Pierwiastek sześcienny to nie dzielenie przez 3. ${n} : 3 = ${n / 3}, a szukasz liczby, której sześcian to ${n}.`
    : `Przy ∛ potrzebujesz trzech jednakowych czynników. Dwa to za mało, bo ${a} · ${a} = ${a * a}.`);
}

/** Poziom 2: pierwiastek z ułamka i ∛ z liczby ujemnej. */
export function level2(seed: number): InputTask {
  const type = 'potegi-l7-2', random = createRandom(seed), form = random.int(0, 2);
  if (form === 0) {
    const cube = random.int(0, 3) === 0, q = random.int(3, cube ? 5 : 12), p = drawUntil(() => coprimeBelow(random, q), (value) => value > 1, q - 1);
    const e = cube ? 3 : 2, sign = cube ? '∛' : '√', n = p ** e, d = q ** e;
    return makeTask(type, seed, `Oblicz: ${sign}[${fr(n, d)}].`, [{ kind: 'frac', label: 'Wynik', answer: [p, q], step: 1 }], [
      ['Policz pierwiastek z licznika i z mianownika', `${sign}${n} = ${p} i ${sign}${d} = ${q}.`],
      ['Zapisz ułamek', `${sign}[${fr(n, d)}] = ${fr(p, q)}, bo ${product(fr(p, q), e)} = ${fr(n, d)}.`],
    ], `Pierwiastek liczysz i z licznika, i z mianownika. Z samego licznika wyszłoby ${fr(p, d)}, a z samego mianownika ${fr(n, q)}.`);
  }
  if (form === 1) {
    const a = drawUntil(() => random.int(2, 15), (value) => value !== 10, 7), n = a * a;
    const under = decimalText({ units: n, places: 2 }), result = decimalText({ units: a, places: 1 }), shown = n % 10 === 0 ? decimalText({ units: n / 10, places: 1 }) : under;
    return makeTask(type, seed, `Oblicz: √${shown}.`, [{ kind: 'dec', label: 'Wynik', answer: result, step: 1 }], [
      ['Zapisz liczbę jako ułamek zwykły', `${shown} = ${fr(n, 100)}.`],
      ['Policz pierwiastek', `√${n} = ${a} i √100 = 10, więc √${shown} = ${fr(a, 10)} = ${result}.`],
    ], `Sprawdź mnożeniem. ${result} · ${result} = ${under}, a ${decimalText({ units: a, places: 2 })} · ${decimalText({ units: a, places: 2 })} = ${decimalText({ units: n, places: 4 })}, czyli za mało.`);
  }
  const a = random.int(2, 10), n = a ** 3;
  return makeTask(type, seed, `Oblicz: ∛[−${n}].`, [{ kind: 'int', label: 'Wynik', answer: -a, step: 1 }], [
    ['Policz bez minusa', `${product(a, 3)} = ${n}, więc ∛${n} = ${a}.`],
    ['Ustal znak', `Trzy minusy w mnożeniu dają minus. ${product(`(−${a})`, 3)} = −${n}, więc ∛[−${n}] = −${a}.`],
  ], `Pierwiastek sześcienny z liczby ujemnej istnieje i jest ujemny. Z pierwiastkiem kwadratowym jest inaczej, bo żadna liczba podniesiona do kwadratu nie daje −${n}.`);
}

/** Poziom 3: szacowanie. */
export function level3(seed: number): InputTask {
  const type = 'potegi-l7-3', random = createRandom(seed), form = random.int(0, 2);
  const cube = form === 1, e = cube ? 3 : 2, sign = cube ? '∛' : '√', name = cube ? 'sześcianów' : 'kwadratów';
  const k = random.int(cube ? 1 : 2, cube ? 5 : 14), low = k ** e, high = (k + 1) ** e, n = random.int(low + 1, high - 1);
  const find: [string, string] = [`Znajdź dwa najbliższe ${cube ? 'sześciany' : 'kwadraty'}`, `${k}^${e} = ${low} i ${k + 1}^${e} = ${high}, a ${low} < ${n} < ${high}.`];
  if (form < 2) return makeTask(type, seed, `Między jakimi kolejnymi liczbami całkowitymi leży ${sign}${n}?`, [numField(k, 1, 'Mniejsza'), numField(k + 1, 1, 'Większa')], [find,
    ['Przejdź do pierwiastków', `${k} < ${sign}${n} < ${k + 1}.`],
  ], `Szukasz najbliższych ${name}, a nie dzielisz ${n} przez ${e}. Najbliższe po obu stronach ${n} to ${low} i ${high}.`);
  const c = pick(random, [k, k + 1]), answer = c === k ? '>' : '<';
  return makeTask(type, seed, `Wstaw znak: √${n} … ${c}.`, [{ kind: 'choice', label: 'Znak', options: ['<', '=', '>'], answer, step: 1 }], [
    ['Zapisz liczbę jako pierwiastek', `${c} = √${c * c}, bo ${c} · ${c} = ${c * c}.`],
    ['Porównaj liczby pod pierwiastkami', `${n} ${answer} ${c * c}, więc √${n} ${answer} ${c}.`],
  ], `Nie porównujesz ${n} z ${c}, bo tylko jedna z tych liczb stoi pod pierwiastkiem. Najpierw ${c} = √${c * c}.`);
}

export const check: InputTask = makeTask('potegi-l7-sprawdz', 0, 'Oblicz √81 i ∛[−8].', [
  { kind: 'int', label: 'Pierwiastek kwadratowy', answer: 9, step: 0 }, { kind: 'int', label: 'Pierwiastek sześcienny', answer: -2, step: 1 },
], [
  ['Policz pierwiastek kwadratowy', '9 · 9 = 81, więc √81 = 9.'],
  ['Policz pierwiastek sześcienny', '(−2) · (−2) · (−2) = −8, więc ∛[−8] = −2.'],
], '√81 to tylko 9, mimo że (−9) · (−9) = 81. Pierwiastek kwadratowy nigdy nie jest ujemny.');
