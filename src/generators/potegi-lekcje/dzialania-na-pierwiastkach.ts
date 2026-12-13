// Lekcja 8 działu „Potęgi i pierwiastki”: mnożenie, dzielenie, wyłączanie czynnika, dodawanie.
import { createRandom } from '../../lib/random';
import type { InputField, InputTask } from '../input-task';
import { drawUntil, makeTask, numField, type Pair, pick, primeFactors, product, rootText } from './shared';

const SMALLEST = 'Pod pierwiastkiem zostaw jak najmniejszą liczbę naturalną.';
/** Liczby, z których nie da się wyłączyć czynnika. */
const SQUARE_FREE = [2, 3, 5, 6, 7, 10];
const rootField = (k: number, m: number, step: number, cube = false): InputField => ({ kind: 'root', label: 'Wynik', answer: [k, m], step, ...(cube ? { cube: true as const } : {}) });
const squareStep = (k: number, m: number): [string, string] =>
  ['Znajdź największą liczbę kwadratową', `Największa liczba kwadratowa, przez którą dzieli się ${k * k * m}, to ${k * k}, bo ${k * k} = ${k}^2 i ${k * k * m} : ${k * k} = ${m}.`];
/** √72 = √[36 · 2] = √36 · √2 = 6√2 */
const takeOut = (k: number, m: number) => `√${k * k * m} = √[${k * k} · ${m}] = √${k * k} · √${m} = ${k}√${m}`;

/** Poziom 1: iloczyn i iloraz, wynik całkowity. */
export function level1(seed: number): InputTask {
  const type = 'potegi-l8-1', random = createRandom(seed), form = random.int(0, 3);
  if (form === 0) {
    const m = pick(random, SQUARE_FREE), [s, t] = drawUntil<Pair>(() => [random.int(1, 4), random.int(1, 4)], ([x, y]) => x !== y && m * x * x <= 60 && m * y * y <= 60, [1, 2]);
    const a = m * s * s, b = m * t * t, result = m * s * t;
    return makeTask(type, seed, `Oblicz: √${a} · √${b}.`, [numField(result, 1)], [
      ['Zapisz pod jednym pierwiastkiem', `√${a} · √${b} = √[${a} · ${b}] = √${a * b}.`],
      ['Policz pierwiastek', `√${a * b} = ${result}, bo ${result} · ${result} = ${a * b}.`],
    ], `Wynik to nie ${a * b}. Pod pierwiastkiem jest ${a * b}, ale pierwiastek trzeba jeszcze policzyć.`);
  }
  if (form === 1) {
    const b = pick(random, SQUARE_FREE), k = drawUntil(() => random.int(2, 7), (value) => value * value * b <= 250, 5), a = k * k * b;
    return makeTask(type, seed, `Oblicz: √${a} : √${b}.`, [numField(k, 1)], [
      ['Zapisz pod jednym pierwiastkiem', `√${a} : √${b} = √[${a} : ${b}] = √${k * k}.`],
      ['Policz pierwiastek', `√${k * k} = ${k}, bo ${k} · ${k} = ${k * k}.`],
    ], `Wynik to nie ${k * k}. Pod pierwiastkiem jest ${k * k}, ale pierwiastek trzeba jeszcze policzyć.`);
  }
  if (form === 2) {
    const m = pick(random, SQUARE_FREE), p = random.int(2, 6), q = random.int(2, 6);
    return makeTask(type, seed, `Oblicz: ${p}√${m} · ${q}√${m}.`, [numField(p * q * m, 2)], [
      ['Pomnóż liczby przed pierwiastkami', `${p} · ${q} = ${p * q}.`],
      ['Pomnóż pierwiastki', `√${m} · √${m} = √${m * m} = ${m}.`],
      ['Pomnóż wyniki', `${p * q} · ${m} = ${p * q * m}.`],
    ], `Liczby przed pierwiastkami mnożysz osobno, a pierwiastki osobno. √${m} · √${m} = ${m}, a nie ${m * m}.`);
  }
  const [a, b, result] = pick(random, [[4, 2, 2], [9, 3, 3], [2, 32, 4], [25, 5, 5], [4, 16, 4], [12, 18, 6], [3, 72, 6], [2, 4, 2], [20, 50, 10]] as [number, number, number][]);
  return makeTask(type, seed, `Oblicz: ∛${a} · ∛${b}.`, [numField(result, 1)], [
    ['Zapisz pod jednym pierwiastkiem', `∛${a} · ∛${b} = ∛[${a} · ${b}] = ∛${a * b}.`],
    ['Policz pierwiastek', `∛${a * b} = ${result}, bo ${product(result, 3)} = ${a * b}.`],
  ], `Stopień pierwiastka się nie zmienia. Pod ∛ jest ${a * b}, więc szukasz liczby, której sześcian to ${a * b}.`);
}

/** Poziom 2: wyłączanie i włączanie czynnika. */
export function level2(seed: number): InputTask {
  const type = 'potegi-l8-2', random = createRandom(seed), form = random.int(0, 3);
  if (form <= 1) {
    const [k, m] = drawUntil<Pair>(() => [random.int(2, 10), pick(random, SQUARE_FREE)], ([x, y]) => x * x * y <= 300, [6, 2]), n = k * k * m;
    return makeTask(type, seed, `Wyłącz czynnik przed pierwiastek: √${n}. ${SMALLEST}`, [rootField(k, m, 1)], [squareStep(k, m),
      ['Wyłącz czynnik', `${takeOut(k, m)}.`],
    ], `Przed pierwiastek wychodzi √${k * k} = ${k}, a nie ${k * k}. Sprawdź, czy ${k}^2 · ${m} = ${n}.`);
  }
  if (form === 2) {
    const [k, m] = pick<Pair>(random, [[2, 2], [2, 3], [2, 5], [2, 7], [2, 10], [3, 2], [3, 3], [3, 5], [4, 2], [5, 2], [5, 3]]), n = k ** 3 * m, factors = primeFactors(n), group = primeFactors(k);
    const triples = group.map((factor) => `(${product(factor, 3)})`).join(' · ');
    return makeTask(type, seed, `Wyłącz czynnik przed pierwiastek: ∛${n}. ${SMALLEST}`, [rootField(k, m, 2, true)], [
      ['Rozłóż na czynniki pierwsze', `${n} = ${factors.join(' · ')}.`],
      ['Znajdź trójki', `${n} = ${triples} · ${m}. ${group.length > 1 ? `Z każdej trójki przed pierwiastek wychodzi jeden czynnik, razem ${group.join(' · ')} = ${k}` : `Z tej trójki przed pierwiastek wychodzi jeden czynnik, czyli ${k}`}.`],
      ['Zapisz wynik', `∛${n} = ∛[${k ** 3} · ${m}] = ${k}∛${m}.`],
    ], `Przy ∛ szukasz trójek, a nie par jednakowych czynników. Przed pierwiastek wychodzi ${k}, bo ${k}^3 = ${k ** 3}.`);
  }
  const k = random.int(2, 7), m = pick(random, SQUARE_FREE);
  return makeTask(type, seed, `Włącz czynnik pod pierwiastek: ${k}√${m}. Jaka liczba będzie pod pierwiastkiem?`, [numField(k * k * m, 1, 'Liczba pod pierwiastkiem')], [
    ['Zapisz liczbę jako pierwiastek', `${k} = √${k * k}, bo ${k} · ${k} = ${k * k}.`],
    ['Pomnóż pierwiastki', `${k}√${m} = √${k * k} · √${m} = √[${k * k} · ${m}] = √${k * k * m}.`],
  ], `Pod pierwiastek wchodzi kwadrat liczby ${k}, czyli ${k * k}. Z samym ${k} wyszłoby √${k * m}, a to za mało.`);
}

/** Poziom 3: dodawanie i odejmowanie, iloczyn z wyłączaniem, porównywanie. */
export function level3(seed: number): InputTask {
  const type = 'potegi-l8-3', random = createRandom(seed), form = random.int(0, 3), m = pick(random, [2, 3, 5, 6, 7]);
  if (form === 0) {
    const p = random.int(2, 9), q = random.int(2, 6), minus = random.int(0, 1) === 0, total = p + q - 1;
    const prompt = minus ? `${p}√${m} + ${q}√${m} − √${m}` : `${p}√${m} + √${m} + ${q}√${m}`, result = minus ? total : total + 2;
    return makeTask(type, seed, `Oblicz: ${prompt}. ${SMALLEST}`, [rootField(result, m, 1)], [
      ['Dopisz niewidoczną jedynkę', `Samo √${m} to 1√${m}. Wszędzie jest √${m}, więc możesz dodawać.`],
      ['Policz liczby przed pierwiastkiem', `${minus ? `${p} + ${q} − 1` : `${p} + 1 + ${q}`} = ${result}, więc wynik to ${result}√${m}.`],
    ], `Liczby pod pierwiastkiem nie dodajesz. √${m} zostaje, tak jak przy dodawaniu jabłek zostają jabłka.`);
  }
  if (form === 1) {
    const { p, q, c, minus } = drawUntil(() => ({ p: random.int(2, 5), q: random.int(2, 5), c: random.int(1, 3), minus: random.int(0, 1) === 0 }), (v) => v.p !== v.q && (!v.minus || v.c * v.p > v.q) && m * Math.max(v.p, v.q) ** 2 <= 150, { p: 3, q: 2, c: 1, minus: true });
    const left = c * p, result = minus ? left - q : left + q, a = p * p * m, b = q * q * m;
    return makeTask(type, seed, `Oblicz: ${rootText(c, a)} ${minus ? '−' : '+'} √${b}. ${SMALLEST}`, [rootField(result, m, 2)], [
      ['Wyłącz czynnik z pierwszego pierwiastka', `${takeOut(p, m)}.${c === 1 ? '' : ` Przed nim stoi ${c}, więc ${c}√${a} = ${c} · ${p}√${m} = ${left}√${m}.`}`],
      ['Wyłącz czynnik z drugiego pierwiastka', `${takeOut(q, m)}.`],
      [minus ? 'Odejmij' : 'Dodaj', `${left}√${m} ${minus ? '−' : '+'} ${q}√${m} = ${rootText(result, m)}.`],
    ], `Liczb ${a} i ${b} pod pierwiastkami nie ${minus ? 'odejmujesz' : 'dodajesz'}. Najpierw w obu pierwiastkach musi zostać ta sama liczba ${m}.`);
  }
  if (form === 2) {
    const [a, b, k, rest] = pick(random, [[6, 15, 3, 10], [6, 10, 2, 15], [10, 15, 5, 6], [6, 3, 3, 2], [10, 2, 2, 5], [14, 2, 2, 7], [6, 8, 4, 3], [12, 2, 2, 6], [15, 3, 3, 5], [10, 5, 5, 2], [12, 6, 6, 2], [21, 3, 3, 7]] as [number, number, number, number][]);
    return makeTask(type, seed, `Oblicz: √${a} · √${b}. ${SMALLEST}`, [rootField(k, rest, 2)], [
      ['Zapisz pod jednym pierwiastkiem', `√${a} · √${b} = √[${a} · ${b}] = √${a * b}.`], squareStep(k, rest),
      ['Wyłącz czynnik', `${takeOut(k, rest)}.`],
    ], `√${a * b} ma dobrą wartość, ale pod pierwiastkiem może być mniejsza liczba. ${a * b} dzieli się przez liczbę kwadratową ${k * k}.`);
  }
  const { p, x, q, y } = drawUntil(() => ({ p: random.int(2, 6), x: pick(random, SQUARE_FREE), q: random.int(2, 6), y: pick(random, SQUARE_FREE) }), (v) => v.x !== v.y && v.p !== v.q && Math.abs(v.p * v.p * v.x - v.q * v.q * v.y) <= 15, { p: 3, x: 5, q: 4, y: 3 });
  const left = p * p * x, right = q * q * y, answer = left > right ? '>' : '<';
  return makeTask(type, seed, `Wstaw znak: ${p}√${x} … ${q}√${y}.`, [{ kind: 'choice', label: 'Znak', options: ['<', '=', '>'], answer, step: 2 }], [
    ['Włącz czynnik po lewej', `${p}√${x} = √[${p * p} · ${x}] = √${left}.`],
    ['Włącz czynnik po prawej', `${q}√${y} = √[${q * q} · ${y}] = √${right}.`],
    ['Porównaj liczby pod pierwiastkami', `${left} ${answer} ${right}, więc ${p}√${x} ${answer} ${q}√${y}.`],
  ], `Nie wystarczy porównać liczb przed pierwiastkami ani samych liczb pod nimi. Najpierw zapisz obie liczby jako √${left} i √${right}.`);
}

export const check: InputTask = makeTask('potegi-l8-sprawdz', 0, `Oblicz √2 · √18, a potem √50 + √2. ${SMALLEST}`, [
  numField(6, 0, 'Iloczyn'), { kind: 'root', label: 'Suma', answer: [6, 2], step: 1 },
], [
  ['Policz iloczyn', '√2 · √18 = √[2 · 18] = √36 = 6.'],
  ['Policz sumę', '√50 = √[25 · 2] = 5√2, więc 5√2 + √2 = 6√2.'],
], 'Przy mnożeniu łączysz liczby pod jednym pierwiastkiem, a przy dodawaniu nie. √50 + √2 to nie √52.');
