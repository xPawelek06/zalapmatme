// Lekcja 3 działu „Potęgi i pierwiastki”: potęga potęgi.
import { createRandom } from '../../lib/random';
import type { InputTask } from '../input-task';
import { asPowerOf, drawUntil, HIDDEN_POWERS, makeTask, ONE_POWER, type Pair, pick, powerField, product } from './shared';

/** Poziom 1: sama potęga potęgi. */
export function level1(seed: number): InputTask {
  const random = createRandom(seed), a = random.int(2, 12);
  const [m, n] = drawUntil<Pair>(() => [random.int(2, 9), random.int(2, 6)], ([x, y]) => x * y !== x + y, [3, 4]);
  return makeTask('potegi-l3-1', seed, `${ONE_POWER} (${a}^${m})^${n}.`, [powerField(a, m * n, 1)], [
    ['Rozpisz potęgę', `(${a}^${m})^${n} = ${product(`${a}^${m}`, n)}.`],
    ['Pomnóż wykładniki', `Wykładnik ${m} powtarza się ${n} razy, więc ${m} · ${n} = ${m * n}.`],
    ['Zapisz potęgę', `(${a}^${m})^${n} = ${a}^${m * n}.`],
  ], `Wykładniki mnożysz, nie dodajesz. ${m} + ${n} = ${m + n}, ale ${a}^${m + n} to wynik innego działania, ${a}^${m} · ${a}^${n}.`);
}

/** Poziom 2: potęga potęgi i mnożenie albo dzielenie. */
export function level2(seed: number): InputTask {
  const random = createRandom(seed), a = random.int(2, 10), divide = random.int(0, 1) === 0, op = divide ? ':' : '·', sign = divide ? '−' : '+';
  // Druga potęga to a^p (q = 1) albo (a^p)^q.
  const { m, n, p, q } = drawUntil(() => ({ m: random.int(2, 6), n: random.int(2, 4), p: random.int(2, 6), q: random.int(1, 2) }),
    (v) => v.m * v.n !== v.m + v.n && (!divide || v.m * v.n - v.p * v.q >= 2), { m: 5, n: 3, p: 4, q: 1 });
  const inner = m * n, k = p * q, total = divide ? inner - k : inner + k, right = q === 1 ? `${a}^${p}` : `(${a}^${p})^${q}`;
  return makeTask('potegi-l3-2', seed, `${ONE_POWER} (${a}^${m})^${n} ${op} ${right}.`, [powerField(a, total, q)], [
    ['Policz potęgę potęgi', `${m} · ${n} = ${inner}, więc (${a}^${m})^${n} = ${a}^${inner}.`],
    ...(q === 1 ? [] : [['Policz drugą potęgę potęgi', `${p} · ${q} = ${k}, więc ${right} = ${a}^${k}.`] as [string, string]]),
    [divide ? 'Odejmij wykładniki' : 'Dodaj wykładniki', `${inner} ${sign} ${k} = ${total}, więc ${a}^${inner} ${op} ${a}^${k} = ${a}^${total}.`],
  ], `To dwie różne reguły. W potędze potęgi wykładniki ${m} i ${n} mnożysz, a przy ${divide ? 'dzieleniu potęg wykładniki odejmujesz' : 'mnożeniu potęg wykładniki dodajesz'}.`);
}

/** Poziom 3: zapisz jako potęgę mniejszej liczby. */
export function level3(seed: number): InputTask {
  const type = 'potegi-l3-3', random = createRandom(seed), [value, base, e] = pick(random, HIDDEN_POWERS), n = random.int(2, 6), inner = e * n;
  const steps: [string, string][] = [
    [`Zapisz ${value} jako potęgę`, `${value} = ${base}^${e}, więc ${value}^${n} = (${base}^${e})^${n}.`],
    ['Pomnóż wykładniki', `${e} · ${n} = ${inner}, więc (${base}^${e})^${n} = ${base}^${inner}.`],
  ];
  if (random.int(0, 1) === 0) return makeTask(type, seed, asPowerOf(base, `${value}^${n}`), [powerField(base, inner, 1, true)], steps,
    `Nie zamieniasz samej podstawy ${value} na ${base}. Zapis ${base}^${n} to za mało, bo każde ${value} to ${product(base, e)}.`);
  const divide = random.int(0, 1) === 0 && inner >= 4, k = random.int(2, divide ? inner - 2 : 9), total = divide ? inner - k : inner + k, op = divide ? ':' : '·';
  return makeTask(type, seed, asPowerOf(base, `${value}^${n} ${op} ${base}^${k}`), [powerField(base, total, 2, true)], [...steps,
    [divide ? 'Odejmij wykładniki' : 'Dodaj wykładniki', `${inner} ${divide ? '−' : '+'} ${k} = ${total}, więc ${base}^${inner} ${op} ${base}^${k} = ${base}^${total}.`],
  ], `Wykładników ${n} i ${k} nie możesz od razu ${divide ? 'odjąć' : 'dodać'}, bo podstawy ${value} i ${base} są różne.`);
}

export const check: InputTask = makeTask('potegi-l3-sprawdz', 0, 'Zapisz w postaci jednej potęgi (2^3)^5 oraz 2^3 · 2^5.', [
  { kind: 'power', label: 'Potęga potęgi', answer: [2, 15], step: 0 }, { kind: 'power', label: 'Iloczyn potęg', answer: [2, 8], step: 1 },
], [
  ['Potęga potęgi', 'Mnożysz wykładniki. 3 · 5 = 15, więc (2^3)^5 = 2^15.'],
  ['Iloczyn potęg', 'Dodajesz wykładniki. 3 + 5 = 8, więc 2^3 · 2^5 = 2^8.'],
], 'Gdy nie pamiętasz, którą regułę wybrać, rozpisz mały przykład. (2^3)^2 = 2^3 · 2^3 = 2^6.');
