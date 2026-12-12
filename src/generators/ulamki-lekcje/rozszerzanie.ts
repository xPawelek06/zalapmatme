// Lekcja 3 działu Ułamki: „Rozszerzanie ułamków”. Specyfikacja: docs/content.md („Lekcja 3”).
import { lcm } from '../../lib/fraction';
import { equalPieces, plural } from '../../lib/fraction-words';
import { createRandom } from '../../lib/random';
import type { InputTask } from '../input-task';
import { commonDenominatorStep, coprimeBelow, drawUntil, expandText, fr, MAX_DENOMINATOR, type Pair, pick, pickPerson, properFraction } from './shared';

/** Poziom 1: rozszerz przez podaną liczbę. */
export function generateLesson3Level1(seed: number): InputTask {
  const random = createRandom(seed);
  const [p, d] = properFraction(random, 2, 10);
  const k = random.int(2, 6);
  return {
    type: 'ulamki-l3-1', seed,
    prompt: `Rozszerz ${fr(p, d)} przez ${k}.`,
    fields: [{ kind: 'frac', label: 'Ułamek', answer: [p * k, d * k], step: 2 }],
    steps: [
      { label: 'Pomnóż licznik', text: `${p} · ${k} = ${p * k}.` },
      { label: 'Pomnóż mianownik', text: `${d} · ${k} = ${d * k}.` },
      { label: 'Zapisz ułamek', text: `${fr(p, d)} = ${fr(p * k, d * k)}.` },
    ],
    hint: `Mnożysz i licznik, i mianownik. Gdy pomnożysz tylko licznik, wyjdzie ${fr(p * k, d)}, a to już inna liczba niż ${fr(p, d)}.`,
  };
}

/** Poziom 2: rozszerz do podanego mianownika albo licznika. */
export function generateLesson3Level2(seed: number): InputTask {
  const random = createRandom(seed);
  const toDenominator = random.int(0, 1) === 0;
  const [p, d] = drawUntil<Pair>(() => properFraction(random, 3, 12), ([n]) => toDenominator || n > 1, [2, 3]);
  const k = random.int(2, 8);
  const n2 = p * k, d2 = d * k;
  return {
    type: 'ulamki-l3-2', seed,
    prompt: toDenominator
      ? `Rozszerz ${fr(p, d)} tak, żeby mianownik był równy ${d2}.`
      : `Rozszerz ${fr(p, d)} tak, żeby licznik był równy ${n2}.`,
    fields: [{ kind: 'frac', label: 'Ułamek', answer: [n2, d2], step: 2 }],
    steps: toDenominator ? [
      { label: 'Znajdź mnożnik', text: `${d2} : ${d} = ${k}, więc mnożysz przez ${k}.` },
      { label: 'Pomnóż licznik', text: `${p} · ${k} = ${n2}.` },
      { label: 'Zapisz ułamek', text: `${fr(p, d)} = ${fr(n2, d2)}.` },
    ] : [
      { label: 'Znajdź mnożnik', text: `${n2} : ${p} = ${k}, więc mnożysz przez ${k}.` },
      { label: 'Pomnóż mianownik', text: `${d} · ${k} = ${d2}.` },
      { label: 'Zapisz ułamek', text: `${fr(p, d)} = ${fr(n2, d2)}.` },
    ],
    hint: toDenominator
      ? `Z ${d} zrobiło się ${d2}, bo pomnożyliśmy przez ${k}. Licznik też mnożysz przez ${k}, a nie dodajesz do niego ${d2 - d}.`
      : `Z ${p} zrobiło się ${n2}, bo pomnożyliśmy przez ${k}. Mianownik też mnożysz przez ${k}, a nie dodajesz do niego ${n2 - p}.`,
  };
}

const TOTALS = [[6, 8, 10, 12], [12, 16, 18, 20, 24, 30], [20, 24, 30, 36, 40, 50, 60]];

/** Poziom 3: zadania z treścią i wspólny mianownik dwóch ułamków. */
export function generateLesson3Level3(seed: number): InputTask {
  const random = createRandom(seed);
  if (random.int(0, 1) === 0) {
    const { name, she } = pickPerson(random);
    const scene = random.int(0, 2);
    const total = pick(random, TOTALS[scene]!);
    const d = pick(random, [2, 3, 4, 5, 6, 8, 9, 10].filter((value) => value < total && total % value === 0));
    const p = coprimeBelow(random, d), k = total / d, count = p * k;
    const ate = she ? 'zjadła' : 'zjadł';
    const scenes: [string, string][] = [
      [`Pizza jest pokrojona na ${equalPieces(total)}. ${name} ${ate} ${fr(p, d)} pizzy. Ile to kawałków?`, 'Kawałków'],
      [`Tabliczka czekolady ma ${total} ${plural(total, 'kostkę', 'kostki', 'kostek')}. ${name} ${ate} ${fr(p, d)} tabliczki. Ile to kostek?`, 'Kostek'],
      [`Parking ma ${total} ${plural(total, 'miejsce', 'miejsca', 'miejsc')}. Samochody zajęły ${fr(p, d)} parkingu. Ile to miejsc?`, 'Miejsc'],
    ];
    const [prompt, label] = scenes[scene]!;
    return {
      type: 'ulamki-l3-3', seed, prompt,
      fields: [
        { kind: 'frac', label: `Ułamek o mianowniku ${total}`, answer: [count, total], step: 1 },
        { kind: 'num', label, answer: count, step: 2 },
      ],
      steps: [
        { label: 'Znajdź mnożnik', text: `Wszystkich części jest ${total}. ${total} : ${d} = ${k}, więc mnożysz przez ${k}.` },
        { label: 'Rozszerz ułamek', text: `${p} · ${k} = ${count}, więc ${fr(p, d)} = ${fr(count, total)}.` },
        { label: 'Odczytaj licznik', text: `Licznik mówi, ile części bierzesz: ${count} z ${total}.` },
      ],
      hint: `Odpowiedź to nie ${p}. W ${fr(p, d)} całość ma ${d} części, a tu części jest ${total}.`,
    };
  }
  const [[p, d1], [q, d2]] = drawUntil<[Pair, Pair]>(
    () => [properFraction(random, 2, 12), properFraction(random, 2, 12)],
    ([[, a], [, b]]) => a !== b && lcm(a, b) <= MAX_DENOMINATOR, [[3, 4], [5, 6]]);
  const common = lcm(d1, d2);
  return {
    type: 'ulamki-l3-3', seed,
    prompt: `Sprowadź ${fr(p, d1)} i ${fr(q, d2)} do najmniejszego wspólnego mianownika.`,
    fields: [
      { kind: 'frac', label: 'Pierwszy ułamek', answer: [p * common / d1, common], step: 1 },
      { kind: 'frac', label: 'Drugi ułamek', answer: [q * common / d2, common], step: 2 },
    ],
    steps: [
      commonDenominatorStep([d1, d2]),
      { label: 'Pierwszy ułamek', text: expandText(p, d1, common) },
      { label: 'Drugi ułamek', text: expandText(q, d2, common) },
    ],
    hint: common === d1 * d2
      ? `Każdy ułamek rozszerzasz osobno: ${fr(p, d1)} przez ${common / d1}, a ${fr(q, d2)} przez ${common / d2}.`
      : `${d1} · ${d2} = ${d1 * d2} też jest wspólnym mianownikiem, ale nie najmniejszym. Najmniejszy to ${common}.`,
  };
}

/** „Sprawdź się” na końcu lekcji 3. */
export const lesson3Check: InputTask = {
  type: 'ulamki-l3-sprawdz', seed: 0,
  prompt: 'Rozszerz {{3/5}} przez 3, a potem rozszerz {{3/5}} do mianownika 20.',
  fields: [
    { kind: 'frac', label: 'Przez 3', answer: [9, 15], step: 0 },
    { kind: 'frac', label: 'Do mianownika 20', answer: [12, 20], step: 1 },
  ],
  steps: [
    { label: 'Rozszerz przez 3', text: '3 · 3 = 9 i 5 · 3 = 15, więc {{3/5}} = {{9/15}}.' },
    { label: 'Rozszerz do mianownika 20', text: '20 : 5 = 4, więc mnożysz przez 4: {{3/5}} = {{12/20}}.' },
  ],
  hint: 'Wszystkie trzy ułamki, {{3/5}}, {{9/15}} i {{12/20}}, to ta sama liczba.',
};
