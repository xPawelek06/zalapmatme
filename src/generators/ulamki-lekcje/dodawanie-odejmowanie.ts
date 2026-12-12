// Lekcja 7 działu Ułamki: „Dodawanie i odejmowanie”. Specyfikacja: docs/content.md („Lekcja 7”).
import { lcm } from '../../lib/fraction';
import { createRandom, type RandomSource } from '../../lib/random';
import type { InputStep, InputTask } from '../input-task';
import { commonDenominatorStep, drawUntil, expandText, fr, MAX_DENOMINATOR, mx, type Pair, pick, pickPerson, properFraction, reduce, resultField, simplifySteps, SIMPLEST } from './shared';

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
    steps: [
      { label: plus ? 'Dodaj liczniki' : 'Odejmij liczniki', text: `${p} ${op} ${q} = ${n}. Mianownik ${d} zostaje: ${fr(n, d)}.` },
      ...tail,
    ],
    hint: plus
      ? `Mianowników nie dodajesz: ${fr(p, d)} + ${fr(q, d)} = ${fr(n, d)}, a nie ${fr(n, 2 * d)}.`
      : `Odejmujesz tylko liczniki. Mianownik ${d} mówi, jakiej wielkości są kawałki, i się nie zmienia.`,
  };
}

/** Poziom 2: różne mianowniki. */
export function generateLesson7Level2(seed: number): InputTask {
  const random = createRandom(seed);
  const plus = random.int(0, 1) === 0;
  const value = ([p, a]: Pair, [q, b]: Pair) => {
    const common = lcm(a, b);
    return p * common / a + (plus ? 1 : -1) * q * common / b;
  };
  const [first, second] = drawUntil<[Pair, Pair]>(
    () => [properFraction(random, 2, 12), properFraction(random, 2, 12)],
    ([x, y]) => x[1] !== y[1] && lcm(x[1], y[1]) <= MAX_DENOMINATOR && value(x, y) > 0 && value(x, y) % lcm(x[1], y[1]) !== 0, [[3, 4], [1, 6]]);
  const [p, d1] = first, [q, d2] = second, common = lcm(d1, d2), op = plus ? '+' : '−';
  const a = p * common / d1, b = q * common / d2, n = value(first, second);
  const tail = simplifySteps(n, common);
  return {
    type: 'ulamki-l7-2', seed,
    prompt: `Oblicz: ${fr(p, d1)} ${op} ${fr(q, d2)}. ${SIMPLEST}`,
    fields: [resultField('Wynik', n, common, 2 + tail.length)],
    steps: [
      commonDenominatorStep([d1, d2]),
      { label: 'Rozszerz ułamki', text: `${expandText(p, d1, common)} ${expandText(q, d2, common)}` },
      { label: plus ? 'Dodaj liczniki' : 'Odejmij liczniki', text: `${a} ${op} ${b} = ${n}. Mianownik ${common} zostaje: ${fr(n, common)}.` },
      ...tail,
    ],
    hint: plus
      ? `To nie ${fr(p + q, d1 + d2)}. Kawałki mają różną wielkość, więc najpierw szukasz wspólnego mianownika.`
      : `Nie odejmuj od razu samych liczników ${p} i ${q}. Mianowniki ${d1} i ${d2} są różne, więc najpierw szukasz wspólnego mianownika.`,
  };
}

interface Mixed { w: number; r: number; d: number }

/** Ostatni krok: skrócona część ułamkowa razem z całościami. */
function finalStep(w: number, r: number, d: number): InputStep {
  const [a, b] = reduce(r, d), result = w === 0 ? fr(a, b) : mx(w, a, b);
  return b === d
    ? { label: 'Zapisz wynik', text: `${a} i ${b} nie mają wspólnego dzielnika większego od 1, więc nic nie skracasz. Wynik: ${result}.` }
    : { label: 'Skróć i zapisz wynik', text: `${r} i ${d} dzielisz przez ${d / b}: ${fr(r, d)} = ${fr(a, b)}. Wynik: ${result}.` };
}

/** Dodawanie i odejmowanie liczb mieszanych: całości i ułamki osobno. */
function mixedSteps(x: Mixed, y: Mixed, plus: boolean): { steps: InputStep[]; n: number; common: number } {
  const common = lcm(x.d, y.d), a = x.r * common / x.d, b = y.r * common / y.d;
  const steps: InputStep[] = [];
  if (x.d !== y.d) {
    steps.push(commonDenominatorStep([x.d, y.d]), { label: 'Rozszerz części ułamkowe', text: `${expandText(x.r, x.d, common)} ${expandText(y.r, y.d, common)}` });
  }
  if (plus) {
    let w = x.w + y.w, r = a + b;
    steps.push({ label: 'Dodaj całości i ułamki osobno', text: `Całości: ${x.w} + ${y.w} = ${w}. Ułamki: ${fr(a, common)} + ${fr(b, common)} = ${fr(r, common)}.` });
    if (r > common) {
      r -= common;
      steps.push({ label: 'Wyłącz całość z ułamka', text: `${fr(r + common, common)} = ${mx(1, r, common)}, więc ${w} + ${mx(1, r, common)} = ${mx(w + 1, r, common)}.` });
      w += 1;
    }
    steps.push(finalStep(w, r, common));
    return { steps, n: w * common + r, common };
  }
  let w = x.w, top = a;
  if (a < b) {
    w -= 1; top += common;
    const borrowed = w === 0 ? fr(top, common) : `${w} + ${fr(top, common)}`;
    steps.push({ label: 'Rozmień jedną całość', text: `${fr(a, common)} to za mało, żeby odjąć ${fr(b, common)}. Jedna całość to ${fr(common, common)}, więc ${mx(x.w, a, common)} = ${borrowed}.` });
  }
  const rest = w - y.w, r = top - b;
  steps.push({ label: 'Odejmij całości i ułamki osobno', text: `Całości: ${w} − ${y.w} = ${rest}. Ułamki: ${fr(top, common)} − ${fr(b, common)} = ${fr(r, common)}.` });
  steps.push(finalStep(rest, r, common));
  return { steps, n: rest * common + r, common };
}

function drawMixed(random: RandomSource, plus: boolean): [Mixed, Mixed] {
  const one = (): Mixed => { const [r, d] = properFraction(random, 2, 12); return { w: random.int(1, 5), r, d }; };
  return drawUntil<[Mixed, Mixed]>(() => [one(), one()], ([x, y]) => {
    const common = lcm(x.d, y.d), a = (x.w * x.d + x.r) * common / x.d, b = (y.w * y.d + y.r) * common / y.d;
    const n = plus ? a + b : a - b;
    return common <= 24 && n > 0 && n % common !== 0;
  }, plus ? [{ w: 2, r: 1, d: 2 }, { w: 1, r: 3, d: 4 }] : [{ w: 3, r: 1, d: 4 }, { w: 1, r: 1, d: 2 }]);
}

/** Poziom 3: liczby mieszane, samo działanie albo zadanie z treścią. */
export function generateLesson7Level3(seed: number): InputTask {
  const random = createRandom(seed);
  const plus = random.int(0, 1) === 0, story = random.int(0, 1) === 0;
  const [x, y] = drawMixed(random, plus);
  const { steps, n, common } = mixedSteps(x, y, plus);
  const A = mx(x.w, x.r, x.d), B = mx(y.w, y.r, y.d);
  const { name, she } = pickPerson(random);
  const walked = she ? 'przeszła' : 'przeszedł';
  const prompt = !story ? `Oblicz: ${A} ${plus ? '+' : '−'} ${B}.` : pick(random, plus ? [
    `Mama kupiła ${A} kg jabłek i ${B} kg gruszek. Ile kilogramów owoców to razem?`,
    `${name} ${walked} rano ${A} km, a po południu ${B} km. Ile kilometrów to razem?`,
    `W jednym dzbanku jest ${A} litra soku, a w drugim ${B} litra. Ile litrów to razem?`,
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
    hint: plus
      ? `Całości dodajesz do całości: ${x.w} + ${y.w} = ${x.w + y.w}, a ułamki do ułamków. Gdy ułamek wyjdzie większy od 1, wyłączasz z niego jeszcze jedną całość.`
      : `Od ${A} odejmujesz i całości, i ułamek, czyli ${y.w} oraz ${fr(y.r, y.d)}. Gdy ułamka jest za mało, rozmieniasz jedną całość.`,
  };
}

/** „Sprawdź się” na końcu lekcji 7. */
export const lesson7Check: InputTask = {
  type: 'ulamki-l7-sprawdz', seed: 0,
  prompt: 'Oblicz {{1/2}} + {{1/3}} oraz {{5/6}} − {{1/3}}. Wyniki zapisz w najprostszej postaci.',
  fields: [
    { kind: 'frac', label: 'Suma', answer: [5, 6], step: 0 },
    { kind: 'frac', label: 'Różnica', answer: [1, 2], step: 1 },
  ],
  steps: [
    { label: 'Dodaj', text: 'Wspólny mianownik to 6: {{1/2}} + {{1/3}} = {{3/6}} + {{2/6}} = {{5/6}}.' },
    { label: 'Odejmij i skróć', text: 'Wspólny mianownik to 6: {{5/6}} − {{1/3}} = {{5/6}} − {{2/6}} = {{3/6}} = {{1/2}}.' },
  ],
  hint: '{{1/2}} + {{1/3}} to nie {{2/5}}. {{2/5}} < {{1/2}}, a po dodaniu musi wyjść więcej niż {{1/2}}.',
};
