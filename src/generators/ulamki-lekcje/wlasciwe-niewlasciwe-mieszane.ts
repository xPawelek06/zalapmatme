// Lekcja 2 działu Ułamki: „Ułamki właściwe, niewłaściwe i liczby mieszane”.
// Specyfikacja: docs/content.md („Lekcja 2”), wygląd: docs/mockups/ulamki-lekcja-2.html.
import { piesSvg } from '../../lib/fraction-pictures';
import { denominatorWord, fractionWords, plural } from '../../lib/fraction-words';
import { createRandom, type RandomSource } from '../../lib/random';
import type { InputTask } from '../input-task';

const NAMES = ['Kasia', 'Tomek', 'Ola', 'Kuba', 'Zosia', 'Bartek'];

/** Liczba mieszana słowami, np. „dwa i trzy czwarte” (część całkowita do 12). */
const WHOLE_WORDS = ['zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć', 'dziesięć', 'jedenaście', 'dwanaście'];
export function mixedWords(whole: number, n: number, d: number): string {
  return `${WHOLE_WORDS[whole]} i ${fractionWords(n, d)}`;
}

function improperToMixedSteps(n: number, d: number) {
  const w = Math.floor(n / d), r = n % d;
  return [
    { label: 'Podziel z resztą', text: `${n} : ${d} = ${w} reszta ${r}, bo ${w} · ${d} = ${w * d} i ${n} − ${w * d} = ${r}.` },
    r === 0
      ? { label: 'Zapisz wynik', text: `Reszta 0, więc nie ma części ułamkowej: {{${n}/${d}}} = ${w}.` }
      : { label: 'Zapisz liczbę mieszaną', text: `Wynik to część całkowita, reszta to licznik, mianownik zostaje: {{${w} ${r}/${d}}}.` },
  ];
}

/** Poziom 1: rozpoznaj ułamek właściwy albo niewłaściwy; odczytaj liczbę mieszaną z rysunku. */
export function generateLesson2Level1(seed: number): InputTask {
  const random = createRandom(seed);
  if (random.int(0, 1) === 0) {
    const d = random.int(2, 12);
    const kind = random.int(0, 2); // 0 mniejszy, 1 równy, 2 większy licznik
    const n = kind === 0 ? random.int(1, d - 1) : kind === 1 ? d : random.int(d + 1, 2 * d + 3);
    const proper = n < d;
    const relation = n < d ? 'mniejsze od' : n === d ? 'równe' : 'większe od';
    return {
      type: 'ulamki-l2-1', seed,
      prompt: `Jaki to ułamek: {{${n}/${d}}}?`,
      fields: [{ kind: 'choice', label: 'Ułamek', options: ['właściwy', 'niewłaściwy'], answer: proper ? 'właściwy' : 'niewłaściwy', step: 1 }],
      steps: [
        { label: 'Porównaj licznik z mianownikiem', text: `Licznik ${n}, mianownik ${d}. ${n} jest ${relation} ${d}.` },
        { label: 'Nazwij ułamek', text: proper
          ? 'Licznik mniejszy od mianownika, więc to ułamek właściwy.'
          : n === d ? 'Licznik równy mianownikowi, więc to ułamek niewłaściwy. Jest równy 1.' : 'Licznik większy od mianownika, więc to ułamek niewłaściwy.' },
      ],
      hint: 'Właściwy ma licznik mniejszy od mianownika. Gdy licznik równa się mianownikowi albo jest większy, ułamek jest niewłaściwy.',
    };
  }
  const d = random.int(2, 8);
  const w = random.int(1, 3);
  const r = random.int(1, d - 1);
  return {
    type: 'ulamki-l2-1', seed,
    prompt: 'Zapisz zamalowaną część jako liczbę mieszaną.',
    picture: piesSvg(w, r, d),
    fields: [
      { kind: 'num', label: 'Całych kół', answer: w, step: 0 },
      { kind: 'frac', label: 'Część ostatniego koła', answer: [r, d], step: 1 },
      { kind: 'mixed', label: 'Liczba mieszana', answer: [w, r, d], step: 2 },
    ],
    steps: [
      { label: 'Policz całe koła', text: `Całych kół: ${w}. To część całkowita.` },
      { label: 'Odczytaj ostatnie koło', text: `Ostatnie koło ma ${d} części, zamalowanych: ${r}. To {{${r}/${d}}}.` },
      { label: 'Zapisz razem', text: `{{${w} ${r}/${d}}}, czyli ${mixedWords(w, r, d)}.` },
    ],
    hint: `Część ułamkowa to tylko ostatnie koło. Mianownik to liczba części jednego koła: ${d}, a nie wszystkich części: ${(w + 1) * d}.`,
  };
}

/** Poziom 2: ułamek niewłaściwy na liczbę mieszaną i odwrotnie. */
export function generateLesson2Level2(seed: number): InputTask {
  const random = createRandom(seed);
  if (random.int(0, 1) === 0) {
    const d = random.int(2, 9), w = random.int(1, 5), r = random.int(1, d - 1);
    const n = w * d + r;
    return {
      type: 'ulamki-l2-2', seed,
      prompt: `Zamień na liczbę mieszaną: {{${n}/${d}}}`,
      fields: [
        { kind: 'num', label: 'Wynik dzielenia', answer: w, step: 0 },
        { kind: 'num', label: 'Reszta', answer: r, step: 0 },
        { kind: 'mixed', label: 'Liczba mieszana', answer: [w, r, d], step: 1 },
      ],
      steps: improperToMixedSteps(n, d),
      hint: `Mianownik się nie zmienia: w {{${n}/${d}}} i w {{${w} ${r}/${d}}} jest ten sam mianownik ${d}.`,
    };
  }
  return mixedToImproper(random, seed, 'ulamki-l2-2', [3, 9], [1, 5]);
}

function mixedToImproper(random: RandomSource, seed: number, type: string, dRange: [number, number], wRange: [number, number]): InputTask {
  const d = random.int(...dRange), w = random.int(...wRange), r = random.int(1, d - 1);
  const n = w * d + r;
  return {
    type, seed,
    prompt: `Zamień na ułamek niewłaściwy: {{${w} ${r}/${d}}}`,
    fields: [
      { kind: 'num', label: `Całości w ${denominatorWord(d, 'gen')}`, answer: w * d, step: 0 },
      { kind: 'num', label: 'Licznik', answer: n, step: 1 },
      { kind: 'frac', label: 'Ułamek', answer: [n, d], step: 2 },
    ],
    steps: [
      { label: 'Zamień całości na części', text: `${w} · ${d} = ${w * d}.` },
      { label: 'Dodaj części z ułamka', text: `${w * d} + ${r} = ${n}. To licznik.` },
      { label: 'Zapisz ułamek', text: `Mianownik zostaje: {{${n}/${d}}}.` },
    ],
    hint: `{{${w} ${r}/${d}}} to ${w} + {{${r}/${d}}}. Mnożysz ${w} · ${d}, a nie ${w} · ${r}.`,
  };
}

/** Poziom 3: większe liczby, reszta 0, zadanie tekstowe. */
export function generateLesson2Level3(seed: number): InputTask {
  const random = createRandom(seed);
  const form = random.int(0, 2);
  if (form === 0) {
    const d = random.int(5, 12), w = random.int(4, 12);
    const r = random.int(1, 4) === 1 ? 0 : random.int(1, d - 1);
    const n = w * d + r;
    return {
      type: 'ulamki-l2-3', seed,
      prompt: `Zamień na liczbę mieszaną albo całkowitą: {{${n}/${d}}}`,
      fields: [
        { kind: 'num', label: 'Wynik dzielenia', answer: w, step: 0 },
        { kind: 'num', label: 'Reszta', answer: r, step: 0 },
        r === 0 ? { kind: 'num', label: 'Wynik', answer: w, step: 1 } : { kind: 'mixed', label: 'Wynik', answer: [w, r, d], step: 1 },
      ],
      steps: improperToMixedSteps(n, d),
      hint: r === 0
        ? `Gdy reszta to 0, wynik jest liczbą całkowitą. Nie piszesz {{${w} 0/${d}}}.`
        : `Szukasz największej wielokrotności ${d}, która nie przekracza ${n}: ${w * d}. Gdy weźmiesz ${(w + 1) * d}, reszta wyjdzie ujemna.`,
    };
  }
  if (form === 1) return mixedToImproper(random, seed, 'ulamki-l2-3', [6, 12], [4, 9]);
  const d = random.int(4, 12), w = random.int(1, 4), r = random.int(1, d - 1);
  const name = NAMES[random.int(0, NAMES.length - 1)]!;
  const n = w * d + r;
  return {
    type: 'ulamki-l2-3', seed,
    prompt: `${name} ma {{${w} ${r}/${d}}} pizzy. Każda pizza ma ${d} ${plural(d, 'kawałek', 'kawałki', 'kawałków')}. Ile kawałków ma ${name} i jaki to ułamek pizzy?`,
    fields: [
      { kind: 'num', label: 'Kawałki w całych pizzach', answer: w * d, step: 0 },
      { kind: 'num', label: 'Wszystkich kawałków', answer: n, step: 1 },
      { kind: 'frac', label: 'Jako ułamek', answer: [n, d], step: 2 },
    ],
    steps: [
      { label: 'Kawałki w całych pizzach', text: `${w} · ${d} = ${w * d}.` },
      { label: 'Dodaj resztę', text: `${w * d} + ${r} = ${n}.` },
      { label: 'Zapisz ułamek', text: `Każdy kawałek to {{1/${d}}} pizzy, więc {{${n}/${d}}}.` },
    ],
    hint: `{{${w} ${r}/${d}}} to ${w} + {{${r}/${d}}} pizzy. Kawałki w całych pizzach liczysz mnożeniem ${w} · ${d}. Nie dodawaj ${w} + ${r}.`,
  };
}

/** „Sprawdź się” na końcu lekcji 2 (stałe zadanie z makiety). */
export const lesson2Check: InputTask = {
  type: 'ulamki-l2-sprawdz', seed: 0,
  prompt: 'Zamień {{7/3}} na liczbę mieszaną, a {{2 1/5}} na ułamek niewłaściwy.',
  fields: [
    { kind: 'mixed', label: 'Liczba mieszana', answer: [2, 1, 3], step: 0 },
    { kind: 'frac', label: 'Ułamek niewłaściwy', answer: [11, 5], step: 1 },
  ],
  steps: [
    { label: 'Na liczbę mieszaną', text: '7 : 3 = 2 reszta 1, więc {{2 1/3}}.' },
    { label: 'Na ułamek niewłaściwy', text: '2 · 5 + 1 = 11, więc {{11/5}}.' },
  ],
  hint: 'W obu zamianach mianownik zostaje ten sam.',
};
