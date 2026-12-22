// Lekcja 4 działu Ułamki: „Skracanie ułamków”. Specyfikacja: docs/content.md („Lekcja 4”).
import { gcd } from '../../lib/fraction';
import { plural } from '../../lib/fraction-words';
import { createRandom } from '../../lib/random';
import { play, type InputStep, type InputTask } from '../input-task';
import { cf, cfBy, drawUntil, fr, mx, pick, pickPerson, properFraction, reduce, reduceStep, simplifySteps, wholeAndRest } from './shared';

const PRIMES = [2, 3, 5, 7, 11];

/** Skrócenie przez podaną liczbę w trzech małych krokach. */
const byDivisorSteps = (n: number, d: number, k: number) => play(
  ['Podziel licznik', `Skrócić przez ${k} to podzielić licznik i mianownik przez ${k}. Najpierw licznik: ${n} : ${k} = ${n / k}.`, `{{*${n} : [k3|${k}]|□}}`],
  ['Podziel mianownik', `Mianownik też dzielisz przez ${k}, czyli ${d} : ${k} = ${d / k}.`, cfBy(n, d, ':', k)],
  ['Zapisz ułamek', `Licznik to ${n / k}, a mianownik to ${d / k}. Wychodzi ${fr(n, d)} = ${fr(n / k, d / k)}.`, `${cf(n, d)} = ${cfBy(n, d, ':', k)} = ${cf(n / k, d / k)}`]);

/** Poziom 1: skróć przez podaną liczbę. */
export function generateLesson4Level1(seed: number): InputTask {
  const random = createRandom(seed);
  const [a, b] = properFraction(random, 2, 10);
  const k = random.int(2, 10), n = a * k, d = b * k;
  return {
    type: 'ulamki-l4-1', seed,
    prompt: `Ułamek ${fr(n, d)} skróć przez ${k}.`,
    fields: [{ kind: 'frac', label: 'Ułamek', answer: [a, b], step: 2 }],
    steps: byDivisorSteps(n, d, k),
    hint: `Dzielisz i licznik, i mianownik, więc wychodzi ${fr(a, b)}. Gdy podzielisz sam licznik, wyjdzie ${fr(a, d)}, a gdy sam mianownik, ${fr(n, b)}. Oba te wyniki są błędne.`,
  };
}

const divisors = (n: number) => Array.from({ length: n }, (_, i) => i + 1).filter((value) => n % value === 0);

/** Skracanie przez NWD: dzielniki obu liczb, wybór największego wspólnego, dzielenie, sprawdzenie. */
export function gcdSteps(n: number, d: number): InputStep[] {
  const g = gcd(n, d), [a, b] = reduce(n, d);
  const list = (value: number, color: number) => divisors(value).map((x) => (x === g ? `[k3|${x}]` : value === x ? `[k${color}|${x}]` : String(x))).join(', ');
  return [
    ...play(
      ['Wypisz dzielniki licznika', `Dzielnik to liczba, przez którą dzielisz bez reszty. Dzielniki ${n} to ${divisors(n).join(', ')}.`, list(n, 1)],
      ['Wypisz dzielniki mianownika', `Dzielniki ${d} to ${divisors(d).join(', ')}.`, list(d, 2)],
      ['Znajdź największy wspólny dzielnik', `Szukasz największej liczby, która stoi na obu listach. To ${g}, więc NWD(${n}, ${d}) = ${g}.`, `NWD([k1|${n}], [k2|${d}]) = [k3|${g}]`]),
    reduceStep(n, d, g, 'Podziel licznik i mianownik przez NWD'),
    ...play(['Sprawdź, czy to koniec', `${a} i ${b} nie mają wspólnego dzielnika większego od 1, więc ${fr(a, b)} jest nieskracalny.`, cf(a, b)]),
  ];
}

/** Poziom 2: NWD licznika i mianownika, potem ułamek nieskracalny. */
export function generateLesson4Level2(seed: number): InputTask {
  const random = createRandom(seed);
  const { a, b, g } = drawUntil(() => {
    const [x, y] = properFraction(random, 2, 12);
    return { a: x, b: y, g: random.int(2, 12) };
  }, (value) => value.b * value.g <= 100, { a: 3, b: 4, g: 6 });
  const n = a * g, d = b * g;
  const first = PRIMES.find((prime) => g % prime === 0)!;
  return {
    type: 'ulamki-l4-2', seed,
    prompt: `Znajdź NWD licznika i mianownika ułamka ${fr(n, d)}. Potem skróć ten ułamek do ułamka nieskracalnego.`,
    fields: [
      { kind: 'num', label: 'NWD', answer: g, step: 2 },
      { kind: 'frac', label: 'Ułamek nieskracalny', answer: [a, b], step: 3 },
    ],
    steps: gcdSteps(n, d),
    hint: first === g
      ? `Przez ${g} dzielisz i licznik, i mianownik, więc wychodzi ${fr(a, b)}. Gdy podzielisz sam licznik, wyjdzie ${fr(a, d)}, a to błędny wynik.`
      : `${first} to wspólny dzielnik, ale nie największy. Po skróceniu przez ${first} wychodzi ${fr(n / first, d / first)}, a ${n / first} i ${d / first} dalej mają wspólny dzielnik.`,
  };
}

/** Liczby, przy których „przyjechało 18 z nich” i „zielonych jest 8” brzmią poprawnie (nie 2, 3, 4, 22…). */
const soundsRight = (count: number) => plural(count, 'one', 'few', 'many') === 'many';

/** Poziom 3: jaka to część (z treścią) oraz skracanie z zamianą na liczbę mieszaną. */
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
      prompt: `${scenes[scene]!} Najpierw zapisz ułamek z liczb podanych w zadaniu. Potem skróć go do ułamka nieskracalnego.`,
      fields: [
        { kind: 'frac', label: 'Ułamek z liczb z zadania', answer: [count, total], step: 1 },
        { kind: 'frac', label: 'Ułamek nieskracalny', answer: [a, b], step: 3 },
      ],
      steps: [
        ...play(
          ['Znajdź mianownik', `Mianownik mówi, ile jest wszystkich. Wszystkich jest ${total}.`, `{{□/[k2|${total}]}}`],
          ['Znajdź licznik', `Pytanie dotyczy ${count} z nich, więc licznik to ${count}. Wychodzi ${fr(count, total)}.`, cf(count, total)]),
        ...simplifySteps(count, total),
      ],
      hint: `W mianowniku stoi liczba wszystkich, czyli ${total}, a nie to, co zostaje po odjęciu (${total} − ${count} = ${total - count}).`,
    };
  }
  const [r, b] = properFraction(random, 2, 8);
  const w = random.int(1, 5), g = random.int(2, 6), a = w * b + r;
  const [whole, rest] = wholeAndRest(a, b);
  return {
    type: 'ulamki-l4-3', seed,
    prompt: `Skróć ułamek ${fr(a * g, b * g)} do ułamka nieskracalnego. Potem zamień go na liczbę mieszaną.`,
    fields: [
      { kind: 'frac', label: 'Po skróceniu', answer: [a, b], step: 1 },
      { kind: 'mixed', label: 'Liczba mieszana', answer: [whole, rest, b], step: 3 },
    ],
    steps: simplifySteps(a * g, b * g),
    hint: `Najpierw skróć, potem dziel: ${a} : ${b} liczy się łatwiej niż ${a * g} : ${b * g}. Wynik jest ten sam, ${mx(whole, rest, b)}.`,
  };
}

/** „Sprawdź się” na końcu lekcji 4: dwa osobne zadania. */
export const lesson4Checks: InputTask[] = [
  {
    type: 'ulamki-l4-sprawdz', seed: 0,
    prompt: 'Ułamek {{10/15}} skróć przez 5.',
    fields: [{ kind: 'frac', label: 'Ułamek', answer: [2, 3], step: 2 }],
    steps: byDivisorSteps(10, 15, 5),
    hint: 'Przez 5 dzielisz i licznik, i mianownik, a nie tylko jedną z tych liczb.',
  },
  {
    type: 'ulamki-l4-sprawdz', seed: 1,
    prompt: 'Ułamek {{24/36}} skróć do ułamka nieskracalnego.',
    fields: [{ kind: 'frac', label: 'Ułamek nieskracalny', answer: [2, 3], step: 3 }],
    steps: gcdSteps(24, 36),
    hint: 'Możesz też skracać po kolei: przez 2, jeszcze raz przez 2 i przez 3. Wynik będzie ten sam, {{2/3}}.',
  },
];
