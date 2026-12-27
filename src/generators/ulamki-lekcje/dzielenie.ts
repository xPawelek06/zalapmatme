// Lekcja 9 działu Ułamki: „Dzielenie”. Specyfikacja: docs/content.md („Lekcja 9”).
import { gcd } from '../../lib/fraction';
import { equalPieces, plural } from '../../lib/fraction-words';
import { createRandom, type RandomSource } from '../../lib/random';
import { play, type InputStep, type InputTask } from '../input-task';
import { cf, coprimeBelow, drawUntil, fr, improperStep, MAX_DENOMINATOR, MEASURE_DENOMINATORS, multiplySteps, mx, type Pair, pick, properFraction, resultField, simplifySteps, SIMPLEST, wholeAndRest } from './shared';

/** Odwrotność ułamka i sprawdzenie. */
const inverseSteps = (n: number, d: number) => play(
  ['Zamień miejscami licznik i mianownik', `Licznik ${n} idzie na dół, a mianownik ${d} na górę. Odwrotność ${fr(n, d)} to ${fr(d, n)}.`, `{{[k1|${n}]/[k2|${d}]}} → {{[k2|${d}]/[k1|${n}]}}`],
  ['Sprawdź', `${fr(n, d)} · ${fr(d, n)} = ${fr(n * d, n * d)} = 1. Liczba razy jej odwrotność daje 1.`, `{{[k1|${n}]/[k2|${d}]}} · {{[k2|${d}]/[k1|${n}]}} = {{${n * d}/${n * d}}} = 1`]);

/** Liczba naturalna jako ułamek z mianownikiem 1. */
const wholeStep = (whole: number): InputStep => ({ label: 'Zapisz liczbę jako ułamek', text: `Liczbę możesz zapisać z mianownikiem 1: ${whole} = ${fr(whole, 1)}.`, line: `${whole} = ${cf(whole, 1)}` });

/** Przykłady do klikania w treści lekcji 9: ułamek, liczba naturalna, liczba mieszana. */
export const inverseExamples = [
  { name: '{{2/3}}', aria: '2 przez 3', steps: inverseSteps(2, 3) },
  { name: '5', aria: '5', steps: [wholeStep(5), ...inverseSteps(5, 1)] },
  { name: '{{2 1/2}}', aria: '2 i 1 przez 2', steps: [improperStep(2, 1, 2), ...inverseSteps(5, 2)] },
];

/** Poziom 1: odwrotność ułamka, liczby całkowitej i liczby mieszanej. */
export function generateLesson9Level1(seed: number): InputTask {
  const random = createRandom(seed);
  const form = random.int(0, 3);
  const before: InputStep[] = [];
  let n: number, d: number, shown: string, hint: string;
  if (form === 2) {
    n = random.int(2, 20); d = 1; shown = String(n);
    before.push({ label: 'Zapisz liczbę jako ułamek', text: `Każda liczba podzielona przez 1 się nie zmienia, więc możesz ją zapisać z mianownikiem 1: ${n} = ${fr(n, 1)}.`, line: `${n} = ${cf(n, 1)}` });
    hint = `${n} = ${fr(n, 1)}, więc odwrotność to ${fr(1, n)}, a nie ${n}.`;
  } else if (form === 3) {
    const [r, m] = properFraction(random, 2, 9), w = random.int(1, 5);
    n = w * m + r; d = m; shown = mx(w, r, m);
    before.push(improperStep(w, r, m));
    hint = `Liczby mieszanej nie odwracasz od razu. Najpierw zapisujesz ${shown} = ${fr(n, d)}, dopiero potem odwracasz.`;
  } else {
    [n, d] = drawUntil<Pair>(() => properFraction(random, 3, 12), ([p]) => p > 1, [2, 3]);
    if (random.int(0, 1) === 0) [n, d] = [d, n];
    shown = fr(n, d);
    hint = `Liczby ${n} i ${d} zostają te same, zamieniają się tylko miejscami. Nic nie mnożysz ani nie dzielisz.`;
  }
  return {
    type: 'ulamki-l9-1', seed,
    prompt: `Podaj odwrotność liczby ${shown}. Zapisz ją jako ułamek, nie jako liczbę mieszaną.`,
    fields: [{ kind: 'frac', label: 'Odwrotność', answer: [d, n], step: before.length }],
    steps: [
      ...before,
      ...inverseSteps(n, d),
    ],
    hint,
  };
}

/** Kroki dzielenia first : second, oba jako ułamki. */
function divideSteps(first: Pair, second: Pair): { steps: InputStep[]; result: Pair } {
  const flipped: Pair = [second[1], second[0]];
  const { steps, result } = multiplySteps(first, flipped);
  return {
    steps: [
      ...play(
        ['Znajdź odwrotność drugiej liczby', `Druga liczba stoi po znaku dzielenia. To ${fr(...second)}. Zamieniasz licznik z mianownikiem i wychodzi ${fr(...flipped)}.`, `{{[k1|${second[0]}]/[k2|${second[1]}]}} → {{[k2|${second[1]}]/[k1|${second[0]}]}}`],
        ['Zamień dzielenie na mnożenie', `Pierwsza liczba zostaje bez zmian. Zamiast dzielić, mnożysz przez odwrotność: ${fr(...first)} : ${fr(...second)} = ${fr(...first)} · ${fr(...flipped)}.`, `${fr(...first)} : {{[k1|${second[0]}]/[k2|${second[1]}]}} = ${fr(...first)} · {{[k2|${second[1]}]/[k1|${second[0]}]}}`]),
      ...steps, ...simplifySteps(...result),
    ],
    result,
  };
}

/** Iloraz niecałkowity i w limitach liczb. */
function quotientFits([a, b]: Pair, [c, d]: Pair): boolean {
  const n = a * d, m = b * c, g = gcd(n, m);
  return m / g > 1 && m / g <= MAX_DENOMINATOR && n / g <= 100;
}

/** Liczba mieszana przez ułamek albo dwie liczby mieszane. */
function mixedTask(seed: number, random: RandomSource): InputTask {
  const { w, f, v, h } = drawUntil(() => ({ w: random.int(1, 4), f: properFraction(random, 2, 8), v: random.int(0, 2), h: properFraction(random, 2, 8) }),
    (t) => quotientFits([t.w * t.f[1] + t.f[0], t.f[1]], [t.v * t.h[1] + t.h[0], t.h[1]]), { w: 2, f: [1, 4] as Pair, v: 1, h: [2, 3] as Pair });
  const first: Pair = [w * f[1] + f[0], f[1]], second: Pair = [v * h[1] + h[0], h[1]];
  const { steps, result } = divideSteps(first, second);
  const all = [improperStep(w, ...f, v > 0 ? 'Zamień pierwszą liczbę na ułamek niewłaściwy' : 'Zamień na ułamek niewłaściwy'), ...(v > 0 ? [improperStep(v, ...h, 'Zamień drugą liczbę na ułamek niewłaściwy')] : []), ...steps];
  return {
    type: 'ulamki-l9-2', seed,
    prompt: `Oblicz: ${mx(w, ...f)} : ${v > 0 ? mx(v, ...h) : fr(...h)}. ${SIMPLEST}`,
    fields: [resultField('Wynik', ...result, all.length - 1)],
    steps: all,
    hint: `Najpierw zamień ${mx(w, ...f)} na ${fr(...first)}. Dopiero potem odwróć drugą liczbę: ${fr(...second)} na ${fr(second[1], second[0])}.`,
  };
}

/** Poziom 2: ułamek przez ułamek, ułamek przez liczbę, liczba przez ułamek, liczby mieszane. */
export function generateLesson9Level2(seed: number): InputTask {
  const random = createRandom(seed);
  const form = random.int(0, 5);
  if (form > 3) return mixedTask(seed, random);
  // 0 i 1: ułamek przez ułamek, 2: przez liczbę, 3: liczba przez ułamek
  const fallback: [Pair, Pair] = form === 2 ? [[3, 4], [2, 1]] : form === 3 ? [[2, 1], [3, 4]] : [[3, 4], [9, 10]];
  const [first, second] = drawUntil<[Pair, Pair]>(() => {
    const x = properFraction(random, 2, 12), y = properFraction(random, 2, 12), k = random.int(2, 9);
    return form === 2 ? [x, [k, 1]] : form === 3 ? [[k, 1], y] : [x, y];
  }, ([x, y]) => quotientFits(x, y), fallback);
  const { steps, result } = divideSteps(first, second);
  const whole = form === 2 ? second[0] : form === 3 ? first[0] : null;
  const all = whole === null ? steps : [wholeStep(whole), ...steps];
  const show = ([n, d]: Pair) => (d === 1 ? String(n) : fr(n, d));
  return {
    type: 'ulamki-l9-2', seed,
    prompt: `Oblicz: ${show(first)} : ${show(second)}. ${SIMPLEST}`,
    fields: [resultField('Wynik', ...result, all.length - 1)],
    steps: all,
    hint: `Odwracasz tylko drugą liczbę, tę po znaku dzielenia: ${show(second)} zmienia się w ${fr(second[1], second[0])}. Pierwsza zostaje bez zmian.`,
  };
}

const PORTIONS: Pair[] = [[1, 2], [1, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 10], [1, 8], [3, 8]];

/** Z treścią: ile razy porcja mieści się w całości. */
function portionsTask(seed: number, random: RandomSource): InputTask {
  const { count, size } = drawUntil(() => ({ count: random.int(3, 24), size: pick(random, PORTIONS) }),
    ({ count: c, size: [n, d] }) => (c * n) % d !== 0 && c * n > d && c * n <= 6 * d, { count: 18, size: [1, 4] as Pair });
  const g = gcd(count * size[0], size[1]), total: Pair = [count * size[0] / g, size[1] / g];
  const [w, r] = wholeAndRest(...total);
  const A = mx(w, r, total[1]), B = fr(...size);
  const [prompt, label] = pick<[string, string]>(random, [
    [`Masz ${A} litra soku. Do każdej szklanki wlewasz ${B} litra. Ile szklanek napełnisz?`, 'Szklanek'],
    [`Wstążka ma ${A} m. Tniesz ją na kawałki po ${B} m. Ile kawałków wyjdzie?`, 'Kawałków'],
    [`Masz ${A} kg cukierków. Do każdej torebki wkładasz ${B} kg. Ile torebek napełnisz?`, 'Torebek'],
  ]);
  const all: InputStep[] = [
    ...play(['Zapisz działanie', `Pytanie brzmi: ile razy ${B} mieści się w ${A}? To dzielenie: ${A} : ${B}.`, `${A} : ${B}`]),
    improperStep(w, r, total[1]), ...divideSteps(total, size).steps,
    ...play(['Zapisz wynik', `Mianownik 1 znaczy, że to liczba naturalna: ${fr(count, 1)} = ${count}.`, `${cf(count, 1)} = ${count}`]),
  ];
  return {
    type: 'ulamki-l9-3', seed, prompt,
    fields: [{ kind: 'num', label, answer: count, step: all.length - 1 }],
    steps: all,
    hint: `Wynik ${count} jest większy niż ${A} i tak ma być. Porcja ${B} jest mniejsza od 1, więc mieści się wiele razy.`,
  };
}

/** Z treścią: podział po równo, czyli liczba mieszana przez naturalną. */
function sharingTask(seed: number, random: RandomSource): InputTask {
  const { w, r, d, k } = drawUntil(() => { const m = pick(random, MEASURE_DENOMINATORS); return { w: random.int(1, 6), r: coprimeBelow(random, m), d: m, k: random.int(2, 8) }; },
    (t) => quotientFits([t.w * t.d + t.r, t.d], [t.k, 1]), { w: 2, r: 1, d: 4, k: 3 });
  const A = mx(w, r, d), { steps, result } = divideSteps([w * d + r, d], [k, 1]);
  const story = pick(random, [
    `Masz ${A} litra soku. Rozlewasz go po równo do ${k} szklanek. Ile litrów będzie w każdej szklance?`,
    `Wstążka ma ${A} m. Tniesz ją na ${equalPieces(k)}. Ile metrów ma jeden kawałek?`,
    `Masz ${A} kg cukierków. Rozdzielasz je po równo do ${k} torebek. Ile kilogramów będzie w każdej torebce?`,
  ]);
  const all: InputStep[] = [
    ...play(['Zapisz działanie', `Dzielisz całość na ${k} ${plural(k, 'równą porcję', 'równe porcje', 'równych porcji')} i pytasz o jedną. Liczysz ${A} : ${k}.`, `${A} : ${k}`]),
    improperStep(w, r, d), wholeStep(k), ...steps,
  ];
  return {
    type: 'ulamki-l9-3', seed,
    prompt: `${story} ${SIMPLEST}`,
    fields: [resultField('Wynik', ...result, all.length - 1)],
    steps: all,
    hint: `Tu wiesz, ile jest porcji (${k}), a szukasz wielkości jednej. Dlatego dzielisz ${A} przez ${k}, a nie odwrotnie.`,
  };
}

/** Poziom 3: same zadania z treścią: ile porcji wyjdzie albo jak duża jest jedna. */
export function generateLesson9Level3(seed: number): InputTask {
  const random = createRandom(seed);
  return pick(random, [portionsTask, sharingTask])(seed, random);
}

/** „Sprawdź się” na końcu lekcji 9: dwa osobne zadania. */
export const lesson9Checks: InputTask[] = [
  {
    type: 'ulamki-l9-sprawdz', seed: 0,
    prompt: 'Podaj odwrotność liczby {{4/7}}.',
    fields: [{ kind: 'frac', label: 'Odwrotność', answer: [7, 4], step: 0 }],
    steps: inverseSteps(4, 7),
    hint: 'Liczby 4 i 7 tylko zamieniają się miejscami. Nic nie mnożysz ani nie dzielisz.',
  },
  {
    type: 'ulamki-l9-sprawdz', seed: 1,
    prompt: `Oblicz: {{2/3}} : {{4/7}}. ${SIMPLEST}`,
    fields: [resultField('Wynik', 7, 6, 5)],
    steps: divideSteps([2, 3], [4, 7]).steps,
    hint: 'Odwracasz tylko drugą liczbę. {{2/3}} zostaje bez zmian.',
  },
];
