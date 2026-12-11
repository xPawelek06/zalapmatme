// Lekcja 2 działu Ułamki: „Ułamki właściwe, niewłaściwe i liczby mieszane”.
// Specyfikacja: docs/content.md („Lekcja 2”), wygląd: docs/mockups/ulamki-lekcja-2.html.
import { denominatorWord, fractionWords, plural } from '../../lib/fraction-words';
import { gcd } from '../../lib/fraction';
import { createRandom, type RandomSource } from '../../lib/random';

/** Licznik części ułamkowej nieskracalny z mianownikiem (skracanie jest dopiero w lekcji 4). */
function coprimeBelow(random: RandomSource, d: number): number {
  let r: number;
  do { r = random.int(1, d - 1); } while (gcd(r, d) !== 1);
  return r;
}
import type { InputTask } from '../input-task';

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

/** Poziom 1: czy ułamek jest właściwy, czy niewłaściwy. */
export function generateLesson2Level1(seed: number): InputTask {
  const random = createRandom(seed);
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

/** Poziom 2: ułamek niewłaściwy na liczbę mieszaną (czasem z resztą 0) i odwrotnie. */
export function generateLesson2Level2(seed: number): InputTask {
  const random = createRandom(seed);
  if (random.int(0, 1) === 0) {
    const d = random.int(2, 12), w = random.int(1, 9);
    const r = random.int(1, 5) === 1 ? 0 : random.int(1, d - 1);
    const n = w * d + r;
    return {
      type: 'ulamki-l2-2', seed,
      prompt: `Zamień na liczbę mieszaną albo całkowitą: {{${n}/${d}}}`,
      fields: [
        { kind: 'num', label: 'Wynik dzielenia', answer: w, step: 0 },
        { kind: 'num', label: 'Reszta', answer: r, step: 0 },
        r === 0 ? { kind: 'num', label: 'Wynik', answer: w, step: 1 } : { kind: 'mixed', label: 'Wynik', answer: [w, r, d], step: 1 },
      ],
      steps: improperToMixedSteps(n, d),
      hint: r === 0
        ? `Gdy reszta to 0, wynik jest liczbą całkowitą. Nie piszesz {{${w} 0/${d}}}.`
        : `Mianownik się nie zmienia: w {{${n}/${d}}} i w {{${w} ${r}/${d}}} jest ten sam mianownik ${d}.`,
    };
  }
  const d = random.int(3, 12), w = random.int(1, 9), r = coprimeBelow(random, d);
  const n = w * d + r;
  return {
    type: 'ulamki-l2-2', seed,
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

const PEOPLE: [string, 'm' | 'f'][] = [['Tomek', 'm'], ['Ola', 'f'], ['Kuba', 'm'], ['Zosia', 'f'], ['Bartek', 'm'], ['Kasia', 'f']];
const pieces = (count: number) => `${count} ${plural(count, 'kawałek', 'kawałki', 'kawałków')}`;
const PIZZA_PARTS = [4, 6, 8, 10, 12];

function toMixedParts(q: number, d: number): [number, number] { return [Math.floor(q / d), q % d]; }

/** Poziom 3: zadania z treścią, kilka kroków (kawałki, odejmowanie, zamiana). */
export function generateLesson2Level3(seed: number): InputTask {
  const random = createRandom(seed);
  const [name, gender] = PEOPLE[random.int(0, PEOPLE.length - 1)]!;
  const ate = gender === 'm' ? 'zjadł' : 'zjadła';
  const form = random.int(0, 2);
  if (form === 0) {
    const d = PIZZA_PARTS[random.int(0, PIZZA_PARTS.length - 1)]!, w = random.int(1, 4), r = coprimeBelow(random, d);
    const n = w * d + r, e = random.int(2, n - 1), q = n - e;
    return {
      type: 'ulamki-l2-3', seed,
      prompt: `${name} ma {{${w} ${r}/${d}}} pizzy. Każdą pizzę pokrojono na ${pieces(d)}. Na kolację ${ate} ${pieces(e)}. Ile kawałków zostało i jaki to ułamek pizzy?`,
      fields: [
        { kind: 'num', label: 'Kawałków na początku', answer: n, step: 0 },
        { kind: 'num', label: 'Zostało kawałków', answer: q, step: 1 },
        { kind: 'frac', label: 'Zostało pizzy', answer: [q, d], step: 2 },
      ],
      steps: [
        { label: 'Zamień pizzę na kawałki', text: `${w} · ${d} + ${r} = ${n}.` },
        { label: 'Odejmij zjedzone', text: `${n} − ${e} = ${q}.` },
        { label: 'Zapisz ułamek', text: `Jeden kawałek to {{1/${d}}} pizzy, więc zostało {{${q}/${d}}} pizzy.` },
      ],
      hint: `Najpierw zamień {{${w} ${r}/${d}}} na kawałki. Nie odejmuj ${e} od ${w}: ${e} to kawałki, a ${w} to całe pizze.`,
    };
  }
  if (form === 1) {
    const d = random.int(6, 12), w = random.int(2, 5);
    let e: number, q: number;
    do { e = random.int(2, w * d - d - 1); q = w * d - e; } while (q % d === 0);
    const [w2, r2] = toMixedParts(q, d);
    const cakes = `${w} ${plural(w, 'ciasto', 'ciasta', 'ciast')}`;
    return {
      type: 'ulamki-l2-3', seed,
      prompt: `Babcia upiekła ${cakes}. Każde pokroiła na ${pieces(d)}. Goście zjedli ${pieces(e)}. Ile ciasta zostało? Zapisz jako liczbę mieszaną.`,
      fields: [
        { kind: 'num', label: 'Kawałków na początku', answer: w * d, step: 0 },
        { kind: 'num', label: 'Zostało kawałków', answer: q, step: 1 },
        { kind: 'mixed', label: 'Zostało ciasta', answer: [w2, r2, d], step: 2 },
      ],
      steps: [
        { label: 'Policz wszystkie kawałki', text: `${w} · ${d} = ${w * d}.` },
        { label: 'Odejmij zjedzone', text: `${w * d} − ${e} = ${q}.` },
        { label: 'Zamień na liczbę mieszaną', text: `${q} : ${d} = ${w2} reszta ${r2}, więc zostało {{${w2} ${r2}/${d}}} ciasta.` },
      ],
      hint: `Jeden kawałek to {{1/${d}}} ciasta, bo każde ciasto ma ${pieces(d)}. ${pieces(q)} to {{${q}/${d}}}, a to zamieniasz dzieleniem z resztą.`,
    };
  }
  const d = PIZZA_PARTS[random.int(0, PIZZA_PARTS.length - 1)]!, w = random.int(1, 3), b = random.int(1, 2);
  let r: number, e: number, f: number;
  do { r = coprimeBelow(random, d); e = random.int(2, w * d + r - 1); f = w * d + r - e + b * d; } while (f % d === 0);
  const n = w * d + r, after = n - e;
  const [w2, r2] = toMixedParts(f, d);
  const brought = b === 1 ? 'jedną całą pizzę' : 'dwie całe pizze';
  return {
    type: 'ulamki-l2-3', seed,
    prompt: `${name} ma {{${w} ${r}/${d}}} pizzy, każda pokrojona na ${pieces(d)}. Na kolację ${ate} ${pieces(e)}, a potem mama przyniosła jeszcze ${brought}. Ile pizzy ma teraz? Zapisz jako liczbę mieszaną.`,
    fields: [
      { kind: 'num', label: 'Kawałków na początku', answer: n, step: 0 },
      { kind: 'num', label: 'Po kolacji', answer: after, step: 1 },
      { kind: 'num', label: 'Kawałków teraz', answer: f, step: 2 },
      { kind: 'mixed', label: 'Pizzy teraz', answer: [w2, r2, d], step: 3 },
    ],
    steps: [
      { label: 'Zamień pizzę na kawałki', text: `${w} · ${d} + ${r} = ${n}.` },
      { label: 'Odejmij zjedzone', text: `${n} − ${e} = ${after}.` },
      { label: 'Dodaj przyniesione', text: `Cała pizza to ${pieces(d)}: ${after} + ${b} · ${d} = ${f}.` },
      { label: 'Zamień na liczbę mieszaną', text: `${f} : ${d} = ${w2} reszta ${r2}, więc {{${w2} ${r2}/${d}}} pizzy.` },
    ],
    hint: `Licz wszystko w kawałkach, a na końcu zamień na liczbę mieszaną. Przyniesioną pizzę też zamieniasz na kawałki: ${b} · ${d} = ${b * d}.`,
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
