// Lekcja 4 działu Ułamki: „Skracanie ułamków”. Specyfikacja: docs/content.md („Lekcja 4”).
import { gcd } from '../../lib/fraction';
import { plural } from '../../lib/fraction-words';
import { createRandom } from '../../lib/random';
import type { InputStep, InputTask } from '../input-task';
import { drawUntil, fr, mx, pick, pickPerson, properFraction, reduce, simplifySteps, wholeAndRest } from './shared';

const PRIMES = [2, 3, 5, 7, 11];

/** Poziom 1: skróć przez podaną liczbę. */
export function generateLesson4Level1(seed: number): InputTask {
  const random = createRandom(seed);
  const [a, b] = properFraction(random, 2, 10);
  const k = random.int(2, 6), n = a * k, d = b * k;
  return {
    type: 'ulamki-l4-1', seed,
    prompt: `Skróć ${fr(n, d)} przez ${k}.`,
    fields: [{ kind: 'frac', label: 'Ułamek', answer: [a, b], step: 2 }],
    steps: [
      { label: 'Podziel licznik', text: `${n} : ${k} = ${a}.` },
      { label: 'Podziel mianownik', text: `${d} : ${k} = ${b}.` },
      { label: 'Zapisz ułamek', text: `${fr(n, d)} = ${fr(a, b)}.` },
    ],
    hint: `Dzielisz i licznik, i mianownik. Gdy podzielisz tylko mianownik, wyjdzie ${fr(n, b)}, a to już inna liczba niż ${fr(n, d)}.`,
  };
}

/** Skracanie po kolei przez liczby pierwsze, tak jak robi to uczeń. */
function shorteningSteps(n: number, d: number): InputStep[] {
  const steps: InputStep[] = [];
  let a = n, b = d;
  for (const prime of PRIMES) {
    while (a % prime === 0 && b % prime === 0) {
      steps.push({ label: `Skróć przez ${prime}`, text: `${a} i ${b} dzielą się przez ${prime}: ${fr(a, b)} = ${fr(a / prime, b / prime)}.` });
      a /= prime; b /= prime;
    }
  }
  return steps;
}

/** Poziom 2: skróć do ułamka nieskracalnego (dzielnik trzeba znaleźć samemu). */
export function generateLesson4Level2(seed: number): InputTask {
  const random = createRandom(seed);
  const { a, b, g } = drawUntil(() => {
    const [x, y] = properFraction(random, 2, 12);
    return { a: x, b: y, g: random.int(2, 12) };
  }, (value) => value.b * value.g <= 100, { a: 3, b: 4, g: 6 });
  const n = a * g, d = b * g;
  const steps = shorteningSteps(n, d);
  const first = PRIMES.find((prime) => g % prime === 0)!;
  const faster = steps.length > 1 ? ` Szybciej: od razu przez ${g}, bo ${n} : ${g} = ${a} i ${d} : ${g} = ${b}.` : '';
  return {
    type: 'ulamki-l4-2', seed,
    prompt: `Skróć ${fr(n, d)} do ułamka nieskracalnego.`,
    fields: [{ kind: 'frac', label: 'Ułamek', answer: [a, b], step: steps.length - 1 }],
    steps: [
      ...steps,
      { label: 'Sprawdź, czy to koniec', text: `${a} i ${b} nie mają wspólnego dzielnika większego od 1, więc ${fr(a, b)} jest nieskracalny.${faster}` },
    ],
    hint: first === g
      ? `Licznik i mianownik dzielisz przez to samo: ${n} przez ${g} i ${d} przez ${g}.`
      : `Po skróceniu przez ${first} wychodzi ${fr(n / first, d / first)}. To jeszcze nie koniec, bo ${n / first} i ${d / first} dalej mają wspólny dzielnik.`,
  };
}

/** Liczby, przy których „przyjechało 18 z nich” i „zielonych jest 8” brzmią poprawnie (nie 2, 3, 4, 22…). */
const soundsRight = (count: number) => plural(count, 'one', 'few', 'many') === 'many';

/** Poziom 3: jaka to część (z treścią) oraz skracanie z wyłączeniem całości. */
export function generateLesson4Level3(seed: number): InputTask {
  const random = createRandom(seed);
  if (random.int(0, 2) > 0) {
    const { name, she } = pickPerson(random);
    const scene = random.int(0, 2);
    const total = scene === 1 ? pick(random, [60, 80, 90, 100, 120, 150]) : pick(random, [16, 18, 20, 21, 24, 25, 26, 27, 28, 30]);
    const count = drawUntil(
      () => scene === 1 ? 5 * random.int(2, total / 5 - 1) : random.int(5, total - 2),
      (value) => gcd(value, total) > 1 && soundsRight(value), scene === 1 ? 45 : total - 2);
    const scenes = [
      `Klasa liczy ${total} ${plural(total, 'osobę', 'osoby', 'osób')}. Na rowerze przyjechało ${count} z nich. Jaka to część klasy?`,
      `Książka ma ${total} stron. ${name} ${she ? 'przeczytała' : 'przeczytał'} już ${count} stron. Jaka to część książki?`,
      `W koszyku ${plural(total, 'jest', 'są', 'jest')} ${total} ${plural(total, 'jabłko', 'jabłka', 'jabłek')}. Zielonych jest ${count}. Jaką częścią wszystkich są zielone?`,
    ];
    const [a, b] = reduce(count, total), g = gcd(count, total);
    return {
      type: 'ulamki-l4-3', seed,
      prompt: `${scenes[scene]!} Skróć ułamek do nieskracalnego.`,
      fields: [
        { kind: 'frac', label: 'Przed skróceniem', answer: [count, total], step: 0 },
        { kind: 'frac', label: 'Po skróceniu', answer: [a, b], step: 1 },
      ],
      steps: [
        { label: 'Zapisz, jaka to część', text: `Wszystkich jest ${total}, to mianownik. Pytanie jest o ${count}, to licznik: ${fr(count, total)}.` },
        { label: 'Skróć ułamek', text: `${count} i ${total} dzielisz przez ${g}: ${fr(count, total)} = ${fr(a, b)}.` },
      ],
      hint: `W mianowniku stoi liczba wszystkich, czyli ${total}, a nie to, co zostaje po odjęciu (${total} − ${count} = ${total - count}).`,
    };
  }
  const [r, b] = properFraction(random, 2, 8);
  const w = random.int(1, 5), g = random.int(2, 6), a = w * b + r;
  const [whole, rest] = wholeAndRest(a, b);
  return {
    type: 'ulamki-l4-3', seed,
    prompt: `Skróć ${fr(a * g, b * g)} do ułamka nieskracalnego i zamień na liczbę mieszaną.`,
    fields: [
      { kind: 'frac', label: 'Po skróceniu', answer: [a, b], step: 0 },
      { kind: 'mixed', label: 'Liczba mieszana', answer: [whole, rest, b], step: 1 },
    ],
    steps: simplifySteps(a * g, b * g),
    hint: `Najpierw skróć, potem dziel: ${a} : ${b} liczy się łatwiej niż ${a * g} : ${b * g}. Wynik jest ten sam, ${mx(whole, rest, b)}.`,
  };
}

/** „Sprawdź się” na końcu lekcji 4. */
export const lesson4Check: InputTask = {
  type: 'ulamki-l4-sprawdz', seed: 0,
  prompt: 'Skróć {{10/15}} przez 5, a {{24/36}} do ułamka nieskracalnego.',
  fields: [
    { kind: 'frac', label: 'Pierwszy ułamek', answer: [2, 3], step: 0 },
    { kind: 'frac', label: 'Drugi ułamek', answer: [2, 3], step: 1 },
  ],
  steps: [
    { label: 'Skróć przez 5', text: '10 : 5 = 2 i 15 : 5 = 3, więc {{10/15}} = {{2/3}}.' },
    { label: 'Skróć do końca', text: '24 i 36 dzielisz przez 12: {{24/36}} = {{2/3}}. Możesz też po kolei: przez 2, jeszcze raz przez 2 i przez 3.' },
  ],
  hint: 'Oba wyniki są takie same, więc {{10/15}} i {{24/36}} to ta sama liczba.',
};
