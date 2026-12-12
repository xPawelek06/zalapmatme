// Lekcja 9 działu Ułamki: „Dzielenie”. Specyfikacja: docs/content.md („Lekcja 9”).
import { gcd } from '../../lib/fraction';
import { createRandom } from '../../lib/random';
import type { InputStep, InputTask } from '../input-task';
import { drawUntil, fr, improperText, MAX_DENOMINATOR, multiplySteps, mx, type Pair, pick, properFraction, resultField, simplifySteps, SIMPLEST, wholeAndRest } from './shared';

/** Poziom 1: odwrotność ułamka, liczby całkowitej i liczby mieszanej. */
export function generateLesson9Level1(seed: number): InputTask {
  const random = createRandom(seed);
  const form = random.int(0, 3);
  const before: InputStep[] = [];
  let n: number, d: number, shown: string, hint: string;
  if (form === 2) {
    n = random.int(2, 20); d = 1; shown = String(n);
    before.push({ label: 'Zapisz liczbę jako ułamek', text: `${n} = ${fr(n, 1)}.` });
    hint = `${n} = ${fr(n, 1)}, więc odwrotność to ${fr(1, n)}, a nie ${n}.`;
  } else if (form === 3) {
    const [r, m] = properFraction(random, 2, 9), w = random.int(1, 5);
    n = w * m + r; d = m; shown = mx(w, r, m);
    before.push({ label: 'Zamień na ułamek niewłaściwy', text: improperText(w, r, m) });
    hint = `Liczby mieszanej nie odwracasz od razu. Najpierw zapisujesz ${shown} = ${fr(n, d)}, dopiero potem odwracasz.`;
  } else {
    [n, d] = drawUntil<Pair>(() => properFraction(random, 3, 12), ([p]) => p > 1, [2, 3]);
    if (random.int(0, 1) === 0) [n, d] = [d, n];
    shown = fr(n, d);
    hint = `Liczby ${n} i ${d} zostają te same, zamieniają się tylko miejscami. Nic nie mnożysz ani nie dzielisz.`;
  }
  return {
    type: 'ulamki-l9-1', seed,
    prompt: `Podaj odwrotność liczby ${shown}. Zapisz ją jako ułamek, bez wyłączania całości.`,
    fields: [{ kind: 'frac', label: 'Odwrotność', answer: [d, n], step: before.length }],
    steps: [
      ...before,
      { label: 'Zamień miejscami licznik i mianownik', text: `Odwrotność ${fr(n, d)} to ${fr(d, n)}.` },
      { label: 'Sprawdź', text: `${fr(n, d)} · ${fr(d, n)} = ${fr(n * d, n * d)} = 1. Liczba razy jej odwrotność daje 1.` },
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
      { label: 'Zamień dzielenie na mnożenie', text: `Pierwsza liczba zostaje, drugą odwracasz: ${fr(...first)} : ${fr(...second)} = ${fr(...first)} · ${fr(...flipped)}.` },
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

/** Poziom 2: ułamek przez ułamek, ułamek przez liczbę, liczba przez ułamek. */
export function generateLesson9Level2(seed: number): InputTask {
  const random = createRandom(seed);
  const form = random.int(0, 3); // 0 i 1: ułamek przez ułamek, 2: przez liczbę, 3: liczba przez ułamek
  const fallback: [Pair, Pair] = form === 2 ? [[3, 4], [2, 1]] : form === 3 ? [[2, 1], [3, 4]] : [[3, 4], [9, 10]];
  const [first, second] = drawUntil<[Pair, Pair]>(() => {
    const x = properFraction(random, 2, 12), y = properFraction(random, 2, 12), k = random.int(2, 9);
    return form === 2 ? [x, [k, 1]] : form === 3 ? [[k, 1], y] : [x, y];
  }, ([x, y]) => quotientFits(x, y), fallback);
  const { steps, result } = divideSteps(first, second);
  const whole = form === 2 ? second[0] : form === 3 ? first[0] : null;
  const all = whole === null ? steps : [{ label: 'Zapisz liczbę jako ułamek', text: `${whole} = ${fr(whole, 1)}.` }, ...steps];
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

/** Poziom 3: liczby mieszane oraz „ile razy się mieści” (z treścią). */
export function generateLesson9Level3(seed: number): InputTask {
  const random = createRandom(seed);
  if (random.int(0, 1) === 0) {
    const { w, f, v, h } = drawUntil(() => ({ w: random.int(1, 4), f: properFraction(random, 2, 8), v: random.int(0, 2), h: properFraction(random, 2, 8) }),
      (t) => quotientFits([t.w * t.f[1] + t.f[0], t.f[1]], [t.v * t.h[1] + t.h[0], t.h[1]]), { w: 2, f: [1, 4] as Pair, v: 1, h: [2, 3] as Pair });
    const first: Pair = [w * f[1] + f[0], f[1]], second: Pair = [v * h[1] + h[0], h[1]];
    const { steps, result } = divideSteps(first, second);
    return {
      type: 'ulamki-l9-3', seed,
      prompt: `Oblicz: ${mx(w, ...f)} : ${v > 0 ? mx(v, ...h) : fr(...h)}. ${SIMPLEST}`,
      fields: [resultField('Wynik', ...result, steps.length)],
      steps: [{ label: 'Zamień na ułamek niewłaściwy', text: `${improperText(w, ...f)}${v > 0 ? ` ${improperText(v, ...h)}` : ''}` }, ...steps],
      hint: `Najpierw zamień ${mx(w, ...f)} na ${fr(...first)}. Dopiero potem odwróć drugą liczbę: ${fr(...second)} na ${fr(second[1], second[0])}.`,
    };
  }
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
  const { steps } = multiplySteps(total, [size[1], size[0]]);
  return {
    type: 'ulamki-l9-3', seed, prompt,
    fields: [{ kind: 'num', label, answer: count, step: 4 }],
    steps: [
      { label: 'Zapisz działanie', text: `Pytanie brzmi: ile razy ${B} mieści się w ${A}? To dzielenie: ${A} : ${B}.` },
      { label: 'Zamień na mnożenie', text: `${improperText(w, r, total[1])} Drugą liczbę odwracasz: ${fr(...total)} : ${B} = ${fr(...total)} · ${fr(size[1], size[0])}.` },
      ...steps,
      { label: 'Zapisz wynik', text: `Mianownik 1 znaczy, że to liczba całkowita: ${fr(count, 1)} = ${count}.` },
    ],
    hint: `Wynik ${count} jest większy niż ${A} i tak ma być. Porcja ${B} jest mniejsza od 1, więc mieści się wiele razy.`,
  };
}

/** „Sprawdź się” na końcu lekcji 9. */
export const lesson9Check: InputTask = {
  type: 'ulamki-l9-sprawdz', seed: 0,
  prompt: 'Podaj odwrotność liczby {{4/7}}, a potem oblicz {{2/3}} : {{4/7}} w najprostszej postaci.',
  fields: [
    { kind: 'frac', label: 'Odwrotność', answer: [7, 4], step: 0 },
    { kind: 'mixed', label: 'Wynik dzielenia', answer: [1, 1, 6], step: 2 },
  ],
  steps: [
    { label: 'Odwróć drugą liczbę', text: 'Odwrotność {{4/7}} to {{7/4}}.' },
    { label: 'Zamień na mnożenie i skróć', text: '{{2/3}} : {{4/7}} = {{2/3}} · {{7/4}}. 2 i 4 dzielisz przez 2: zostaje 1 i 2.' },
    { label: 'Pomnóż i wyłącz całości', text: '{{1/3}} · {{7/2}} = {{7/6}} = {{1 1/6}}.' },
  ],
  hint: 'Odwracasz tylko drugą liczbę. {{2/3}} zostaje bez zmian.',
};
