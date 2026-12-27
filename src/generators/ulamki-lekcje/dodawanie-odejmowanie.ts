// Lekcja 7 działu Ułamki: „Dodawanie i odejmowanie”. Specyfikacja: docs/content.md („Lekcja 7”).
import { lcm } from '../../lib/fraction';
import { createRandom, type RandomSource } from '../../lib/random';
import { play, type InputStep, type InputTask } from '../input-task';
import { cf, cm, commonDenominatorSteps, coprimeBelow, drawUntil, expandStep, fr, MAX_DENOMINATOR, MEASURE_DENOMINATORS, mx, type Pair, pick, pickPerson, properFraction, reduce, reduceStep, resultField, simplifySteps, SIMPLEST } from './shared';

/** Działanie na licznikach przy tym samym mianowniku. */
function sameDenominatorStep(p: number, op: '+' | '−', q: number, d: number): InputStep {
  const n = op === '+' ? p + q : p - q;
  return { label: op === '+' ? 'Dodaj liczniki' : 'Odejmij liczniki', text: `Mianowniki są takie same, więc ${op === '+' ? 'dodajesz' : 'odejmujesz'} tylko liczniki: ${p} ${op} ${q} = ${n}. Mianownik ${d} zostaje: ${fr(n, d)}.`, line: `{{*${p} ${op} ${q}|${d}}} = ${cf(n, d)}` };
}

/** Ułamki o różnych mianownikach: wspólny mianownik, rozszerzanie, działanie, najprostsza postać. */
function differentSteps([p, d1]: Pair, op: '+' | '−', [q, d2]: Pair): InputStep[] {
  const common = lcm(d1, d2), a = p * common / d1, b = q * common / d2;
  return [
    ...commonDenominatorSteps([d1, d2]),
    expandStep('Rozszerz pierwszy ułamek', p, d1, common),
    expandStep('Rozszerz drugi ułamek', q, d2, common),
    sameDenominatorStep(a, op, b, common),
    ...simplifySteps(op === '+' ? a + b : a - b, common),
  ];
}

/** Poziom 1: ten sam mianownik, wynik mniejszy od 1. */
export function generateLesson7Level1(seed: number): InputTask {
  const random = createRandom(seed);
  const plus = random.int(0, 1) === 0;
  const d = random.int(4, 12);
  const [p, q] = drawUntil<Pair>(() => [random.int(1, d - 1), random.int(1, d - 1)], ([a, b]) => (plus ? a + b < d : a > b), [2, 1]);
  const n = plus ? p + q : p - q, op = plus ? '+' : '−';
  const tail = simplifySteps(n, d);
  return {
    type: 'ulamki-l7-1', seed,
    prompt: `Oblicz: ${fr(p, d)} ${op} ${fr(q, d)}. ${SIMPLEST}`,
    fields: [resultField('Wynik', n, d, tail.length)],
    steps: [sameDenominatorStep(p, op, q, d), ...tail],
    hint: plus
      ? `Mianowników nie dodajesz: ${fr(p, d)} + ${fr(q, d)} = ${fr(n, d)}, a nie ${fr(n, 2 * d)}.`
      : `Odejmujesz tylko liczniki. Mianownik ${d} mówi, jakiej wielkości są kawałki, i się nie zmienia.`,
  };
}

/** Dwa ułamki właściwe o różnych mianownikach. */
function properTask(seed: number, random: RandomSource): InputTask {
  const plus = random.int(0, 1) === 0;
  const value = ([p, a]: Pair, [q, b]: Pair) => {
    const common = lcm(a, b);
    return p * common / a + (plus ? 1 : -1) * q * common / b;
  };
  const [first, second] = drawUntil<[Pair, Pair]>(
    () => [properFraction(random, 2, 12), properFraction(random, 2, 12)],
    ([x, y]) => x[1] !== y[1] && lcm(x[1], y[1]) <= MAX_DENOMINATOR && value(x, y) > 0 && value(x, y) % lcm(x[1], y[1]) !== 0, [[3, 4], [1, 6]]);
  const [p, d1] = first, [q, d2] = second, common = lcm(d1, d2), op = plus ? '+' : '−';
  const n = value(first, second), steps = differentSteps(first, op, second);
  return {
    type: 'ulamki-l7-2', seed,
    prompt: `Oblicz: ${fr(p, d1)} ${op} ${fr(q, d2)}. ${SIMPLEST}`,
    fields: [resultField('Wynik', n, common, steps.length - 1)],
    steps,
    hint: plus
      ? `To nie ${fr(p + q, d1 + d2)}. Kawałki mają różną wielkość, więc najpierw szukasz wspólnego mianownika.`
      : `Nie odejmuj od razu samych liczników ${p} i ${q}. Mianowniki ${d1} i ${d2} są różne, więc najpierw szukasz wspólnego mianownika.`,
  };
}

interface Mixed { w: number; r: number; d: number }

/** Ostatnie kroki: skrócona część ułamkowa razem z całościami. */
function finalSteps(w: number, r: number, d: number): InputStep[] {
  const [a, b] = reduce(r, d), result = w === 0 ? fr(a, b) : mx(w, a, b), line = w === 0 ? cf(a, b) : cm(w, a, b);
  if (b === d) return play(['Zapisz wynik', `${a} i ${b} nie mają wspólnego dzielnika większego od 1, więc nic nie skracasz. Wynik: ${result}.`, line]);
  return [reduceStep(r, d, d / b, 'Skróć część ułamkową'), ...play(['Zapisz wynik', w === 0 ? `Całości nie zostały, więc wynik to ${result}.` : `Całości masz ${w}, a ułamek to ${fr(a, b)}. Wynik: ${result}.`, line])];
}

/** Dodawanie i odejmowanie liczb mieszanych: całości i ułamki osobno. */
function mixedSum(x: Mixed, y: Mixed, plus: boolean): { steps: InputStep[]; n: number; common: number } {
  const common = lcm(x.d, y.d), a = x.r * common / x.d, b = y.r * common / y.d;
  const steps: InputStep[] = [];
  if (x.d !== y.d) steps.push(...commonDenominatorSteps([x.d, y.d]), expandStep('Rozszerz pierwszą część ułamkową', x.r, x.d, common), expandStep('Rozszerz drugą część ułamkową', y.r, y.d, common));
  if (plus) {
    let w = x.w + y.w, r = a + b;
    steps.push(...play(
      ['Dodaj całości', `${x.w} + ${y.w} = ${w}.`, `[k4|${x.w}] + [k4|${y.w}] = [k4|${w}]`],
      ['Dodaj ułamki', `Mianowniki są takie same, więc dodajesz liczniki: ${a} + ${b} = ${r}. Wychodzi ${fr(r, common)}.`, `${cf(a, common)} + ${cf(b, common)} = ${cf(r, common)}`]));
    if (r > common) {
      r -= common;
      steps.push(...play(
        ['Wyłącz całość z ułamka', `Licznik jest większy od mianownika, więc jest tam jedna całość, czyli ${fr(common, common)}. Zostaje ${r + common} − ${common} = ${r}, więc ${fr(r + common, common)} = ${mx(1, r, common)}.`, `${cf(r + common, common)} = ${cm(1, r, common)}`],
        ['Dodaj tę całość do reszty', `${w} + ${mx(1, r, common)} = ${mx(w + 1, r, common)}.`, `[k4|${w}] + ${cm(1, r, common)} = ${cm(w + 1, r, common)}`]));
      w += 1;
    }
    steps.push(...finalSteps(w, r, common));
    return { steps, n: w * common + r, common };
  }
  let w = x.w, top = a;
  if (a < b) {
    w -= 1; top += common;
    const borrowed = w === 0 ? fr(top, common) : `${w} + ${fr(top, common)}`;
    steps.push(...play(
      ['Sprawdź, czy wystarczy ułamka', `Od ${fr(a, common)} nie odejmiesz ${fr(b, common)}, bo ${a} < ${b}. Musisz rozmienić jedną całość.`, `${cf(a, common)} < ${cf(b, common)}`],
      ['Rozmień jedną całość', `Jedna całość to ${fr(common, common)}. Dodajesz ją do ułamka: ${common} + ${a} = ${top}. Całości zostaje o jedną mniej, więc ${mx(x.w, a, common)} = ${borrowed}.`, `${cm(x.w, a, common)} = ${w === 0 ? '' : `[k4|${w}] + `}${cf(top, common)}`]));
  }
  const rest = w - y.w, r = top - b;
  steps.push(...play(
    ['Odejmij całości', `${w} − ${y.w} = ${rest}.`, `[k4|${w}] − [k4|${y.w}] = [k4|${rest}]`],
    ['Odejmij ułamki', `Mianowniki są takie same, więc odejmujesz liczniki: ${top} − ${b} = ${r}. Wychodzi ${fr(r, common)}.`, `${cf(top, common)} − ${cf(b, common)} = ${cf(r, common)}`]), ...finalSteps(rest, r, common));
  return { steps, n: rest * common + r, common };
}

function drawMixed(random: RandomSource, plus: boolean, story: boolean): [Mixed, Mixed] {
  const one = (): Mixed => {
    const d = story ? pick(random, MEASURE_DENOMINATORS) : random.int(2, 12);
    return { w: random.int(1, 5), r: coprimeBelow(random, d), d };
  };
  return drawUntil<[Mixed, Mixed]>(() => [one(), one()], ([x, y]) => {
    const common = lcm(x.d, y.d), a = (x.w * x.d + x.r) * common / x.d, b = (y.w * y.d + y.r) * common / y.d;
    const n = plus ? a + b : a - b;
    return common <= (story ? 20 : 24) && n > 0 && n % common !== 0;
  }, plus ? [{ w: 2, r: 1, d: 2 }, { w: 1, r: 3, d: 4 }] : [{ w: 3, r: 1, d: 4 }, { w: 1, r: 1, d: 2 }]);
}

const mixedHint = (x: Mixed, y: Mixed, plus: boolean) => plus
  ? `Całości dodajesz do całości: ${x.w} + ${y.w} = ${x.w + y.w}, a ułamki do ułamków. Gdy ułamek wyjdzie większy od 1, zamieniasz go na liczbę mieszaną i dodajesz do całości.`
  : `Od ${mixedText(x)} odejmujesz i całości, i ułamek, czyli ${y.w} oraz ${fr(y.r, y.d)}. Gdy ułamka jest za mało, rozmieniasz jedną całość.`;
const mixedText = ({ w, r, d }: Mixed) => mx(w, r, d);

/** Dwie liczby mieszane, samo działanie. */
function mixedTask(seed: number, random: RandomSource): InputTask {
  const plus = random.int(0, 1) === 0, [x, y] = drawMixed(random, plus, false);
  const { steps, n, common } = mixedSum(x, y, plus);
  return {
    type: 'ulamki-l7-2', seed,
    prompt: `Oblicz: ${mixedText(x)} ${plus ? '+' : '−'} ${mixedText(y)}. ${SIMPLEST}`,
    fields: [resultField('Wynik', n, common, steps.length - 1)],
    steps,
    hint: mixedHint(x, y, plus),
  };
}

/** Poziom 2: raz ułamki o różnych mianownikach, raz liczby mieszane. */
export function generateLesson7Level2(seed: number): InputTask {
  const random = createRandom(seed);
  return pick(random, [properTask, mixedTask])(seed, random);
}

/** Z treścią, jedno działanie: uczeń sam wybiera, czy dodać, czy odjąć. */
function storyTask(seed: number, random: RandomSource): InputTask {
  const plus = random.int(0, 1) === 0, [x, y] = drawMixed(random, plus, true);
  const { steps, n, common } = mixedSum(x, y, plus);
  const A = mixedText(x), B = mixedText(y), { name, she } = pickPerson(random), walked = she ? 'przeszła' : 'przeszedł';
  const prompt = pick(random, plus ? [
    `Mama kupiła ${A} kg jabłek i ${B} kg gruszek. Ile to razem kilogramów owoców?`,
    `${name} ${walked} rano ${A} km, a po południu ${B} km. Ile to razem kilometrów?`,
    `W jednym dzbanku jest ${A} litra soku, a w drugim ${B} litra. Ile to razem litrów?`,
  ] : [
    `Deska ma ${A} m długości. Odcięto z niej ${B} m. Ile metrów zostało?`,
    `Trasa ma ${A} km. ${name} ${walked} już ${B} km. Ile kilometrów zostało?`,
    `W dzbanku było ${A} litra soku. Wypito ${B} litra. Ile litrów zostało?`,
  ]);
  return {
    type: 'ulamki-l7-3', seed,
    prompt: `${prompt} ${SIMPLEST}`,
    fields: [resultField('Wynik', n, common, steps.length - 1)],
    steps,
    hint: mixedHint(x, y, plus),
  };
}

/** Wynik działania jako liczba mieszana w najprostszej postaci. */
function toMixed(n: number, common: number): Mixed {
  const [a, d] = reduce(n, common);
  return { w: Math.floor(a / d), r: a % d, d };
}

/** Z treścią, dwa działania: ile ubyło razem, potem ile zostało. */
function twoStepStory(seed: number, random: RandomSource): InputTask {
  // Mianowniki z jednej rodziny, żeby wspólny był mały i zostało miejsce na dwa działania.
  const family = pick(random, [[2, 4], [2, 4, 8], [2, 5, 10]]);
  const one = (min: number, max: number): Mixed => { const d = pick(random, family); return { w: random.int(min, max), r: coprimeBelow(random, d), d }; };
  const [all, first, second] = drawUntil<[Mixed, Mixed, Mixed]>(() => [one(4, 9), one(1, 3), one(1, 3)], ([x, y, z]) => {
    const [a, b, c] = [x, y, z].map(({ w, r, d }) => (w * d + r) * 40 / d) as [number, number, number];
    return (b + c) % 40 !== 0 && a > b + c && (a - b - c) % 40 !== 0;
  }, [{ w: 6, r: 1, d: 2 }, { w: 1, r: 1, d: 4 }, { w: 2, r: 1, d: 2 }]);
  const together = mixedSum(first, second, true), sum = toMixed(together.n, together.common), left = mixedSum(all, sum, false);
  const [A, B, C, S] = [all, first, second, sum].map(mixedText) as [string, string, string, string];
  const { name, she } = pickPerson(random), walked = she ? 'przeszła' : 'przeszedł';
  const [story, gone] = pick<[string, string]>(random, [
    [`Deska ma ${A} m długości. Najpierw odcięto z niej ${B} m, a potem jeszcze ${C} m. Ile metrów zostało?`, 'odcięto'],
    [`Trasa ma ${A} km. ${name} ${walked} rano ${B} km, a po południu ${C} km. Ile kilometrów zostało?`, `${walked} ${name}`],
    [`W dzbanku było ${A} litra soku. Rano wypito ${B} litra, a wieczorem ${C} litra. Ile litrów zostało?`, 'wypito'],
  ]);
  const steps = [
    ...play([`Zapisz, ile ${gone} razem`, `Dodajesz obie części: ${B} + ${C}.`, `${B} + ${C}`]), ...together.steps,
    ...play(['Zapisz, ile zostało', `Od całości odejmujesz to, co razem ubyło: ${A} − ${S}.`, `${A} − ${S}`]), ...left.steps,
  ];
  return {
    type: 'ulamki-l7-3', seed,
    prompt: `${story} ${SIMPLEST}`,
    fields: [resultField('Wynik', left.n, left.common, steps.length - 1)],
    steps,
    hint: `Są tu dwa działania. ${S} to dopiero to, co ubyło razem. Pytanie jest o to, co zostało, więc odejmujesz jeszcze od ${A}.`,
  };
}

/** Poziom 3: same zadania z treścią, z jednym albo z dwoma działaniami. */
export function generateLesson7Level3(seed: number): InputTask {
  const random = createRandom(seed);
  return pick(random, [storyTask, twoStepStory])(seed, random);
}

/** „Sprawdź się” na końcu lekcji 7: dwa osobne zadania. */
export const lesson7Checks: InputTask[] = [
  {
    type: 'ulamki-l7-sprawdz', seed: 0,
    prompt: `Oblicz: {{1/2}} + {{1/3}}. ${SIMPLEST}`,
    fields: [resultField('Suma', 5, 6, 4)],
    steps: differentSteps([1, 2], '+', [1, 3]),
    hint: '{{1/2}} + {{1/3}} to nie {{2/5}}. {{2/5}} < {{1/2}}, a po dodaniu musi wyjść więcej niż {{1/2}}.',
  },
  {
    type: 'ulamki-l7-sprawdz', seed: 1,
    prompt: `Oblicz: {{5/6}} − {{1/3}}. ${SIMPLEST}`,
    fields: [resultField('Różnica', 1, 2, 6)],
    steps: differentSteps([5, 6], '−', [1, 3]),
    hint: 'Nie zatrzymuj się na {{3/6}}. Najprostsza postać to ułamek nieskracalny.',
  },
];
