// Lekcja 6 działu Ułamki: „Ułamki dziesiętne”. Specyfikacja: docs/content.md („Lekcja 6”).
import { decimalText, normalizeDecimal, padDecimal, type Decimal } from '../../lib/decimal';
import { plural } from '../../lib/fraction-words';
import { createRandom, type RandomSource } from '../../lib/random';
import type { InputStep, InputTask } from '../input-task';
import { coprimeBelow, digitsWord, drawUntil, fr, mx, type Pair, PEOPLE, pick, zerosWord } from './shared';

/** Mianowniki, które da się rozszerzyć do 10, 100 albo 1000. */
const DECIMAL_DENOMINATORS = [2, 4, 5, 8, 20, 25, 50];

/** Najmniejsza z liczb 10, 100, 1000, do której da się rozszerzyć mianownik d. */
function powerOfTenFor(d: number): { target: number; places: number } {
  const places = [1, 2, 3].find((value) => 10 ** value % d === 0)!;
  return { target: 10 ** places, places };
}

/** Ułamek zwykły o „dobrym” mianowniku jako dziesiętny, np. 3/4 → 0,75. */
export function toDecimal(n: number, d: number): Decimal {
  const { target, places } = powerOfTenFor(d);
  return { units: n * target / d, places };
}

/** Kroki zamiany ułamka właściwego na dziesiętny przez rozszerzenie do 10, 100 albo 1000. */
export function toDecimalSteps(n: number, d: number): InputStep[] {
  const { target } = powerOfTenFor(d), k = target / d;
  return [
    { label: `Rozszerz do mianownika ${target}`, text: `${target} : ${d} = ${k}, więc ${fr(n, d)} = ${fr(n * k, target)}.` },
    { label: 'Zapisz z przecinkiem', text: `${fr(n * k, target)} = ${decimalText(toDecimal(n, d))}.` },
  ];
}

export function randomDecimalFraction(random: RandomSource): Pair {
  const d = pick(random, DECIMAL_DENOMINATORS);
  return [coprimeBelow(random, d), d];
}

const standsWord = (places: number) => `${plural(places, 'stoi', 'stoją', 'stoi')} ${digitsWord(places)}`;

/** Poziom 1: zapis z przecinkiem i z kreską ułamkową (mianownik 10, 100, 1000). */
export function generateLesson6Level1(seed: number): InputTask {
  const random = createRandom(seed);
  const toComma = random.int(0, 1) === 0;
  const places = random.int(1, 3), d = 10 ** places;
  const digits = random.int(1, places); // ile cyfr ma licznik: często trafiają się zera zaraz po przecinku
  const n = drawUntil(() => random.int(10 ** (digits - 1), 10 ** digits - 1), (value) => value % 10 !== 0, 7);
  const text = decimalText({ units: n, places }), missing = places - digits;
  const wrong = decimalText({ units: n, places: digits });
  if (toComma) {
    return {
      type: 'ulamki-l6-1', seed,
      prompt: `Zapisz z przecinkiem: ${fr(n, d)}`,
      fields: [{ kind: 'dec', label: 'Ułamek dziesiętny', answer: text, step: 1 }],
      steps: [
        { label: 'Policz zera w mianowniku', text: `${d} ma ${zerosWord(places)}, więc po przecinku ${standsWord(places)}.` },
        { label: 'Wpisz licznik po przecinku', text: missing === 0
          ? `Licznik ${n} ma ${plural(places, 'jedną cyfrę', digitsWord(places), digitsWord(places))}, więc ${fr(n, d)} = ${text}.`
          : `Licznik ${n} jest za krótki, więc przed nim dopisujesz ${zerosWord(missing)}: ${fr(n, d)} = ${text}.` },
      ],
      hint: missing === 0
        ? `Ile zer ma mianownik, tyle cyfr stoi po przecinku. Tu ${d} ma ${zerosWord(places)}.`
        : `${fr(n, d)} to ${text}, a nie ${wrong}, bo ${wrong} = ${fr(n, 10 ** digits)}.`,
    };
  }
  return {
    type: 'ulamki-l6-1', seed,
    prompt: `Zapisz jako ułamek o mianowniku 10, 100 albo 1000: ${text}`,
    fields: [{ kind: 'frac', label: 'Ułamek zwykły', answer: [n, d], step: 1, denominators: [10, 100, 1000] }],
    steps: [
      { label: 'Policz cyfry po przecinku', text: `Po przecinku ${standsWord(places)}, więc mianownik ma ${zerosWord(places)}: ${d}.` },
      { label: 'Zapisz ułamek', text: `Licznik to liczba po przecinku${missing > 0 ? ' bez zer z przodu' : ''}: ${n}. Wychodzi ${text} = ${fr(n, d)}.` },
    ],
    hint: missing === 0
      ? `Ile cyfr stoi po przecinku, tyle zer ma mianownik. W ${text} po przecinku ${standsWord(places)}.`
      : `Zera zaraz po przecinku też liczysz. W ${text} po przecinku ${standsWord(places)}, więc mianownik to ${d}, a nie ${10 ** digits}.`,
  };
}

/** Poziom 2: ułamek zwykły na dziesiętny (rozszerzanie) i dziesiętny na nieskracalny (skracanie). */
export function generateLesson6Level2(seed: number): InputTask {
  const random = createRandom(seed);
  const toComma = random.int(0, 1) === 0;
  const [n, d] = randomDecimalFraction(random);
  const value = toDecimal(n, d), text = decimalText(value);
  const { target } = powerOfTenFor(d), k = target / d;
  if (toComma) {
    return {
      type: 'ulamki-l6-2', seed,
      prompt: `Zamień na ułamek dziesiętny: ${fr(n, d)}`,
      fields: [{ kind: 'dec', label: 'Ułamek dziesiętny', answer: text, step: 1 }],
      steps: toDecimalSteps(n, d),
      hint: `${fr(n, d)} to nie ${n},${d}. Nie wstawiaj przecinka między licznik a mianownik. Najpierw potrzebujesz mianownika ${target}.`,
    };
  }
  return {
    type: 'ulamki-l6-2', seed,
    prompt: `Zamień na ułamek zwykły nieskracalny: ${text}`,
    fields: [{ kind: 'frac', label: 'Ułamek', answer: [n, d], step: 1 }],
    steps: [
      { label: 'Zapisz z kreską ułamkową', text: `Po przecinku ${standsWord(value.places)}, więc mianownik to ${target}. Zapisujesz ${text} = ${fr(value.units, target)}.` },
      { label: 'Skróć ułamek', text: `${value.units} i ${target} dzielisz przez ${k}, czyli ${fr(value.units, target)} = ${fr(n, d)}.` },
    ],
    hint: `${fr(value.units, target)} to dobra wartość, ale ten ułamek da się jeszcze skrócić przez ${k}.`,
  };
}

function orderDecimals(seed: number, random: RandomSource): InputTask {
  const w = random.int(0, 3), a = random.int(1, 8);
  const padded = (value: Decimal) => padDecimal(value, 3);
  // Ta sama albo sąsiednia pierwsza cyfra i różna liczba cyfr: wtedy wychodzi błąd „dłuższy znaczy większy”.
  const list = drawUntil<Decimal[]>(() => [1, 2, 3].map((places) => {
    const head = a + random.int(0, 1), tail = places === 1 ? 0 : random.int(1, 10 ** (places - 1) - 1);
    return { units: w * 10 ** places + head * 10 ** (places - 1) + tail, places };
  }), (values) => values.every(({ units }) => units % 10 !== 0) && new Set(values.map((value) => padded(value).units)).size === 3,
  [{ units: 5, places: 1 }, { units: 45, places: 2 }, { units: 405, places: 3 }]);
  for (let i = list.length - 1; i > 0; i--) { const j = random.int(0, i); [list[i], list[j]] = [list[j]!, list[i]!]; }
  const sorted = [...list].sort((x, y) => padded(x).units - padded(y).units);
  const shortest = list.find((value) => value.places === 1)!;
  return {
    type: 'ulamki-l6-3', seed,
    prompt: `Ustaw od najmniejszego do największego: ${list.map(decimalText).join('; ')}`,
    fields: ['Najmniejszy', 'Środkowy', 'Największy'].map((label, index) => ({ kind: 'dec' as const, label, answer: decimalText(sorted[index]!), step: 1 })),
    steps: [
      { label: 'Wyrównaj liczbę cyfr', text: `Dopisz zera na końcu, żeby po przecinku były 3 cyfry: ${list.map((value) => value.places === 3 ? decimalText(value) : `${decimalText(value)} = ${decimalText(padded(value))}`).join('; ')}.` },
      { label: 'Porównaj', text: `${sorted.map((value) => decimalText(padded(value))).join(' < ')}.` },
    ],
    hint: `Więcej cyfr po przecinku nie znaczy, że liczba jest większa. Porównujesz dopiero po dopisaniu zer: ${decimalText(shortest)} = ${decimalText(padded(shortest))}.`,
  };
}

function mixedAndDecimal(seed: number, random: RandomSource): InputTask {
  const w = random.int(1, 9), [n, d] = randomDecimalFraction(random);
  const part = toDecimal(n, d), text = decimalText({ units: w * 10 ** part.places + part.units, places: part.places });
  const target = 10 ** part.places, k = target / d;
  if (random.int(0, 1) === 0) {
    return {
      type: 'ulamki-l6-3', seed,
      prompt: `Zamień na ułamek dziesiętny: ${mx(w, n, d)}`,
      fields: [{ kind: 'dec', label: 'Ułamek dziesiętny', answer: text, step: 2 }],
      steps: [...toDecimalSteps(n, d), { label: 'Dopisz całości', text: `Część całkowita ${w} stoi przed przecinkiem: ${w} + ${decimalText(part)} = ${text}.` }],
      hint: `Zamieniasz tylko część ułamkową ${fr(n, d)}. Część całkowita ${w} zostaje i stoi przed przecinkiem.`,
    };
  }
  return {
    type: 'ulamki-l6-3', seed,
    prompt: `Zamień na liczbę mieszaną i skróć część ułamkową: ${text}`,
    fields: [{ kind: 'mixed', label: 'Liczba mieszana', answer: [w, n, d], step: 2 }],
    steps: [
      { label: 'Oddziel całości', text: `Przed przecinkiem stoi ${w}, to część całkowita. Zostaje ${decimalText(part)}.` },
      { label: 'Zapisz z kreską ułamkową', text: `${decimalText(part)} = ${fr(part.units, target)}.` },
      { label: 'Skróć i zapisz razem', text: `${part.units} i ${target} dzielisz przez ${k}, czyli ${fr(part.units, target)} = ${fr(n, d)}. Razem ${text} = ${mx(w, n, d)}.` },
    ],
    hint: `Skracasz tylko część ułamkową. Część całkowita ${w} zostaje bez zmian.`,
  };
}

function whoHasMore(seed: number, random: RandomSource): InputTask {
  const i = random.int(0, PEOPLE.length - 1), j = (i + random.int(1, PEOPLE.length - 1)) % PEOPLE.length;
  const [name1, gender] = PEOPLE[i]!, name2 = PEOPLE[j]![0], she = gender === 'f';
  const { n, d, other } = drawUntil(() => {
    const [p, q] = randomDecimalFraction(random);
    return { n: p, d: q, other: normalizeDecimal({ units: random.int(1, 99), places: 2 }) };
  }, (value) => {
    const x = padDecimal(toDecimal(value.n, value.d), 3).units, y = padDecimal(value.other, 3).units;
    return x !== y && Math.abs(x - y) <= 150;
  }, { n: 3, d: 4, other: { units: 7, places: 1 } });
  const value = toDecimal(n, d), places = Math.max(value.places, other.places);
  const x = padDecimal(value, places), y = padDecimal(other, places), more = x.units > y.units ? name1 : name2;
  const [verb, unit, question] = pick(random, [
    [she ? 'wypiła' : 'wypił', 'litra wody', 'Kto wypił więcej?'],
    [she ? 'przeszła' : 'przeszedł', 'kilometra', 'Kto przeszedł więcej?'],
    [she ? 'zebrała' : 'zebrał', 'kilograma malin', 'Kto zebrał więcej?'],
  ] as const);
  return {
    type: 'ulamki-l6-3', seed,
    prompt: `${name1} ${verb} ${fr(n, d)} ${unit}, a ${name2} ${decimalText(other)} ${unit}. ${question} Zapisz ${fr(n, d)} z przecinkiem i porównaj.`,
    fields: [
      { kind: 'dec', label: `${name1} (z przecinkiem)`, answer: decimalText(value), step: 1 },
      { kind: 'choice', label: 'Więcej', options: [name1, name2], answer: more, step: 2 },
    ],
    steps: [...toDecimalSteps(n, d), { label: 'Porównaj', text: `${decimalText(x)} ${x.units > y.units ? '>' : '<'} ${decimalText(y)}, więc większą liczbę ma ${more}.` }],
    hint: `Porównujesz dopiero, gdy obie liczby są zapisane w ten sam sposób: ${decimalText(x)} i ${decimalText(y)}.`,
  };
}

/** Poziom 3: kolejność ułamków dziesiętnych, liczby mieszane w obie strony, kto więcej (z treścią). */
export function generateLesson6Level3(seed: number): InputTask {
  const random = createRandom(seed);
  return pick(random, [orderDecimals, mixedAndDecimal, whoHasMore])(seed, random);
}

/** „Sprawdź się” na końcu lekcji 6. */
export const lesson6Check: InputTask = {
  type: 'ulamki-l6-sprawdz', seed: 0,
  prompt: 'Zamień {{3/5}} na ułamek dziesiętny, a 0,08 na ułamek zwykły nieskracalny.',
  fields: [
    { kind: 'dec', label: 'Ułamek dziesiętny', answer: '0,6', step: 0 },
    { kind: 'frac', label: 'Ułamek zwykły', answer: [2, 25], step: 1 },
  ],
  steps: [
    { label: 'Na dziesiętny', text: '10 : 5 = 2, więc {{3/5}} = {{6/10}} = 0,6.' },
    { label: 'Na zwykły', text: 'Po przecinku stoją 2 cyfry: 0,08 = {{8/100}}. 8 i 100 dzielisz przez 4, czyli {{8/100}} = {{2/25}}.' },
  ],
  hint: '0,08 to osiem setnych, a nie osiem dziesiątych. Osiem dziesiątych to 0,8.',
};
