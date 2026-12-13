// Lekcja 9 działu „Potęgi i pierwiastki”: potęgi i pierwiastki w jednym działaniu.
import { createRandom } from '../../lib/random';
import type { InputTask } from '../input-task';
import { drawUntil, makeTask, numField, type Pair, pick, product } from './shared';

/** Poziom 1: potęga i pierwiastek znoszą się nawzajem. */
export function level1(seed: number): InputTask {
  const type = 'potegi-l9-1', random = createRandom(seed), form = random.int(0, 3);
  if (form === 0) {
    const a = drawUntil(() => random.int(2, 50), (value) => !Number.isInteger(Math.sqrt(value)), 7);
    return makeTask(type, seed, `Oblicz: (√${a})^2.`, [numField(a, 1)], [
      ['Rozpisz kwadrat', `(√${a})^2 = √${a} · √${a}.`],
      ['Skorzystaj z definicji pierwiastka', `√${a} to liczba, która razy ona sama daje ${a}, więc (√${a})^2 = ${a}.`],
    ], `Nie musisz wiedzieć, ile to dokładnie √${a}. Kwadrat cofa pierwiastek kwadratowy, więc nie zostaje √${a}, tylko ${a}.`);
  }
  if (form === 1) {
    const a = drawUntil(() => random.int(2, 60), (value) => Math.round(Math.cbrt(value)) ** 3 !== value, 4);
    return makeTask(type, seed, `Oblicz: (∛${a})^3.`, [numField(a, 1)], [
      ['Rozpisz sześcian', `(∛${a})^3 = ${product(`∛${a}`, 3)}.`],
      ['Skorzystaj z definicji pierwiastka', `∛${a} to liczba, której sześcian jest równy ${a}, więc (∛${a})^3 = ${a}.`],
    ], `Stopień pierwiastka i wykładnik muszą być takie same. (∛${a})^3 = ${a}, ale (∛${a})^2 to jeszcze nie ${a}.`);
  }
  const cube = form === 3, e = cube ? 3 : 2, sign = cube ? '∛' : '√', degree = cube ? 'sześcienny' : 'kwadratowy';
  const [a, half] = cube ? pick<Pair>(random, [[2, 2], [3, 2], [2, 3], [5, 2], [2, 4], [10, 2]]) : pick<Pair>(random, [[3, 2], [5, 2], [2, 3], [2, 4], [3, 3], [2, 5], [7, 2], [10, 3]]);
  const n = half * e;
  return makeTask(type, seed, `Oblicz: ${sign}[${a}^${n}].`, [numField(a ** half, 1)], [
    ['Zapisz potęgę jako potęgę potęgi', `${n} = ${half} · ${e}, więc ${a}^${n} = (${a}^${half})^${e}.`],
    ['Policz pierwiastek', `Pierwiastek ${degree} cofa potęgę ${e}, więc ${sign}[${a}^${n}] = ${a}^${half} = ${a ** half}.`],
  ], `Pod pierwiastkiem wykładnik ${n} dzielisz przez ${e}. Zostaje ${a}^${half}, a nie samo ${a}.`);
}

const TRIPLES: [number, number, number][] = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [8, 15, 17]];

/** Poziom 2: kolejność działań. */
export function level2(seed: number): InputTask {
  const type = 'potegi-l9-2', random = createRandom(seed), form = random.int(0, 3);
  if (form === 0) {
    const [a, b, c] = pick(random, TRIPLES);
    return makeTask(type, seed, `Oblicz: √[${a}^2 + ${b}^2].`, [numField(c, 2)], [
      ['Policz potęgi pod pierwiastkiem', `${a}^2 = ${a * a} i ${b}^2 = ${b * b}.`],
      ['Dodaj pod pierwiastkiem', `${a * a} + ${b * b} = ${c * c}.`],
      ['Policz pierwiastek', `√${c * c} = ${c}.`],
    ], `Pierwiastka nie liczysz z każdego składnika osobno. ${a} + ${b} = ${a + b}, a √${c * c} = ${c}.`);
  }
  if (form === 1) {
    const r = random.int(3, 12), a = pick(random, [2, 3]), n = random.int(2, 3), power = a ** n, c = random.int(2, 12), product2 = r * power;
    return makeTask(type, seed, `Oblicz: √${r * r} · ${a}^${n} − ${c}.`, [numField(product2 - c, 2)], [
      ['Policz pierwiastek i potęgę', `√${r * r} = ${r} i ${a}^${n} = ${power}.`],
      ['Pomnóż', `${r} · ${power} = ${product2}.`],
      ['Odejmij', `${product2} − ${c} = ${product2 - c}.`],
    ], `Wykładnik ${n} dotyczy tylko ${a}. Nie mnożysz najpierw ${r} przez ${a}, bo potęga ma pierwszeństwo przed mnożeniem.`);
  }
  if (form === 2) {
    const [k, m] = drawUntil<Pair>(() => [random.int(2, 6), pick(random, [2, 3, 5, 6, 7])], ([x, y]) => x !== y, [3, 2]);
    return makeTask(type, seed, `Oblicz: (${k}√${m})^2.`, [numField(k * k * m, 1)], [
      ['Podnieś do kwadratu każdy czynnik', `(${k}√${m})^2 = ${k}^2 · (√${m})^2.`],
      ['Policz', `${k}^2 = ${k * k} i (√${m})^2 = ${m}, więc ${k * k} · ${m} = ${k * k * m}.`],
    ], `Do kwadratu podnosisz i ${k}, i √${m}. Gdy ${k} zostawisz bez potęgi, wyjdzie ${k} · ${m} = ${k * m}.`);
  }
  const a = random.int(2, 5), b = drawUntil(() => random.int(3, 10), (value) => value !== a, 6), c = random.int(2, 6), total = a + b * b - c;
  return makeTask(type, seed, `Oblicz: ∛${a ** 3} + ${b}^2 − √${c * c}.`, [numField(total, 2)], [
    ['Policz pierwiastki', `∛${a ** 3} = ${a} i √${c * c} = ${c}.`],
    ['Policz potęgę', `${b}^2 = ${b * b}.`],
    ['Dodaj i odejmij', `${a} + ${b * b} − ${c} = ${total}.`],
  ], `Nie pomiń małej trójki przy pierwszym pierwiastku. ∛${a ** 3} = ${a}, bo ${product(a, 3)} = ${a ** 3}.`);
}

/** Poziom 3: dłuższe działania i zadania z geometrii. */
export function level3(seed: number): InputTask {
  const type = 'potegi-l9-3', random = createRandom(seed), form = random.int(0, 3);
  if (form === 0) {
    const k = random.int(2, 6), m = pick(random, [2, 3, 5]), area = k * k * m;
    return makeTask(type, seed, `Pole kwadratu jest równe ${area} cm^2. Oblicz obwód tego kwadratu. Pod pierwiastkiem zostaw jak najmniejszą liczbę naturalną.`, [{ kind: 'root', label: 'Obwód (cm)', answer: [4 * k, m], step: 1 }], [
      ['Policz bok', `Pole to bok do kwadratu, więc bok ma √${area} = √[${k * k} · ${m}] = ${k}√${m} cm.`],
      ['Policz obwód', `Kwadrat ma 4 równe boki, więc 4 · ${k}√${m} = ${4 * k}√${m} cm.`],
    ], `Pola nie dzielisz przez 4. Dzielenie przez 4 daje bok z obwodu, a tu z pola ${area} liczysz pierwiastek.`);
  }
  if (form === 1) {
    const e = pick(random, [2, 3, 4, 5, 7, 8, 9, 10]), volume = e ** 3;
    return makeTask(type, seed, `Objętość sześcianu jest równa ${volume} cm^3. Oblicz pole powierzchni tego sześcianu.`, [numField(6 * e * e, 2, 'Pole (cm²)')], [
      ['Policz krawędź', `Objętość to krawędź do sześcianu, więc krawędź ma ∛${volume} = ${e} cm.`],
      ['Policz pole jednej ściany', `${e}^2 = ${e * e} cm^2.`],
      ['Policz pole powierzchni', `Sześcian ma 6 ścian, więc 6 · ${e * e} = ${6 * e * e} cm^2.`],
    ], `Krawędź liczysz z ∛, bo objętość ma trzy wymiary. Dopiero pole ściany to ${e}^2.`);
  }
  if (form === 2) {
    const [a, b] = drawUntil<Pair>(() => [pick(random, [2, 3, 5, 6, 7]), random.int(2, 6)], ([x, y]) => x * y * y <= 180, [2, 5]);
    const c = random.int(2, 3), d = pick(random, [2, 3]), minus = d ** c, square = b * b, sum = square + minus;
    return makeTask(type, seed, `Oblicz: (√${a * b * b} : √${a})^2 + ${d}^${c}.`, [numField(sum, 2)], [
      ['Policz nawias', `√${a * b * b} : √${a} = √[${a * b * b} : ${a}] = √${square} = ${b}.`],
      ['Policz potęgi', `${b}^2 = ${square} i ${d}^${c} = ${minus}.`],
      ['Dodaj', `${square} + ${minus} = ${sum}.`],
    ], `Wykładnik 2 dotyczy całego nawiasu. Najpierw nawias, czyli ${b}, a dopiero potem kwadrat.`);
  }
  const [x, y, hx, hy] = pick(random, [[2, 3, 3, 1], [2, 3, 2, 1], [2, 5, 2, 1], [3, 2, 2, 1], [2, 3, 1, 2], [2, 5, 3, 1], [2, 3, 2, 2], [3, 5, 1, 1], [2, 7, 2, 1]] as [number, number, number, number][]);
  const show = (base: number, exponent: number) => (exponent === 1 ? String(base) : `${base}^${exponent}`), value = x ** hx * y ** hy;
  return makeTask(type, seed, `Oblicz: √[${x}^${2 * hx} · ${y}^${2 * hy}].`, [numField(value, 2)], [
    ['Rozdziel pierwiastek', `√[${x}^${2 * hx} · ${y}^${2 * hy}] = √[${x}^${2 * hx}] · √[${y}^${2 * hy}].`],
    ['Policz każdy pierwiastek', `√[${x}^${2 * hx}] = ${show(x, hx)}${hx === 1 ? '' : ` = ${x ** hx}`} i √[${y}^${2 * hy}] = ${show(y, hy)}${hy === 1 ? '' : ` = ${y ** hy}`}.`],
    ['Pomnóż', `${x ** hx} · ${y ** hy} = ${value}.`],
  ], `Rozdzielasz tak tylko mnożenie i dzielenie. Gdyby między potęgami stał plus, najpierw trzeba by policzyć całą sumę, czyli ${x ** (2 * hx)} + ${y ** (2 * hy)} = ${x ** (2 * hx) + y ** (2 * hy)}.`);
}

export const check: InputTask = makeTask('potegi-l9-sprawdz', 0, 'Oblicz √[9 + 16] oraz √9 + √16.', [
  numField(5, 0, 'Jeden pierwiastek'), numField(7, 1, 'Dwa pierwiastki'),
], [
  ['Policz jeden pierwiastek', 'Najpierw dodawanie pod pierwiastkiem. 9 + 16 = 25, więc √[9 + 16] = √25 = 5.'],
  ['Policz dwa pierwiastki', '√9 = 3 i √16 = 4, więc √9 + √16 = 3 + 4 = 7.'],
], 'Wyniki 5 i 7 są różne, więc pierwiastka z sumy nie wolno rozdzielać na dwa pierwiastki.');
