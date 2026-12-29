// Lekcja 6 działu Ułamki: „Ułamki dziesiętne”. Specyfikacja: docs/content.md („Lekcja 6”).
import { decimalText, normalizeDecimal, padDecimal, type Decimal } from '../../lib/decimal';
import { plural } from '../../lib/fraction-words';
import { createRandom, type RandomSource } from '../../lib/random';
import { play, type InputStep, type InputTask } from '../input-task';
import { cf, cfBy, cm, coprimeBelow, digitsWord, drawUntil, fr, mx, type Pair, PEOPLE, pick, reduceStep, zerosWord } from './shared';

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

/** Kroki zamiany ułamka właściwego na dziesiętny przez rozszerzenie do 10, 100 albo 1000. Trzy kroki. */
export function toDecimalSteps(n: number, d: number): InputStep[] {
  const { target, places } = powerOfTenFor(d), k = target / d, text = decimalText(toDecimal(n, d));
  return play(
    ['Wybierz nowy mianownik', `Szukasz najmniejszej z liczb 10, 100, 1000, którą podzielisz przez ${d} bez reszty. To ${target}, bo ${target} : ${d} = ${k}.`, `[k2|${target}] : [k2|${d}] = [k3|${k}]`],
    [`Rozszerz do mianownika ${target}`, `Licznik i mianownik mnożysz przez ${k}. ${n} · ${k} = ${n * k} i ${d} · ${k} = ${target}, więc ${fr(n, d)} = ${fr(n * k, target)}.`, `${cf(n, d)} = ${cfBy(n, d, '·', k)} = ${cf(n * k, target)}`],
    ['Zapisz z przecinkiem', `${target} ma ${zerosWord(places)}, więc po przecinku ${standsWord(places)}. Wychodzi ${fr(n * k, target)} = ${text}.`, `${cf(n * k, target)} = 0,[k1|${text.split(',')[1]}]`]);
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
      prompt: `Zapisz jako ułamek dziesiętny:\n${fr(n, d)}`,
      fields: [{ kind: 'dec', label: 'Ułamek dziesiętny', answer: text, step: 2 }],
      steps: play(
        ['Policz zera w mianowniku', `${d} ma ${zerosWord(places)}, więc po przecinku ${standsWord(places)}.`, `{{${n}/[k2|${d}]}} = 0,${'□'.repeat(places)}`],
        ['Policz cyfry licznika', missing === 0
          ? `Licznik ${n} ma ${plural(places, 'jedną cyfrę', digitsWord(places), digitsWord(places))}. Tyle, ile trzeba.`
          : `Licznik ${n} ma ${plural(digits, 'jedną cyfrę', digitsWord(digits), digitsWord(digits))}. To za mało, więc przed nim dopisujesz ${zerosWord(missing)}.`, `[k3|${'0'.repeat(missing)}][k1|${n}]`.replace('[k3|]', '')],
        ['Wpisz licznik po przecinku', `Całości nie ma, więc przed przecinkiem piszesz 0. Wychodzi ${fr(n, d)} = ${text}.`, `${cf(n, d)} = 0,[k1|${text.split(',')[1]}]`]),
      hint: missing === 0
        ? `Ile zer ma mianownik, tyle cyfr stoi po przecinku. Tu ${d} ma ${zerosWord(places)}.`
        : `${fr(n, d)} to ${text}, a nie ${wrong}, bo ${wrong} = ${fr(n, 10 ** digits)}.`,
    };
  }
  return {
    type: 'ulamki-l6-1', seed,
    prompt: `Zapisz jako ułamek o mianowniku 10, 100 albo 1000:\n${text}`,
    fields: [{ kind: 'frac', label: 'Ułamek zwykły', answer: [n, d], step: 2, denominators: [10, 100, 1000] }],
    steps: play(
      ['Policz cyfry po przecinku', `W ${text} po przecinku ${standsWord(places)}.`, `0,[k1|${text.split(',')[1]}]`],
      ['Zapisz mianownik', `Ile cyfr stoi po przecinku, tyle zer ma mianownik. Więc mianownik ma ${zerosWord(places)}: ${d}.`, `{{□/[k2|${d}]}}`],
      ['Zapisz licznik', `Licznik to liczba po przecinku${missing > 0 ? ' bez zer z przodu' : ''}: ${n}. Wychodzi ${text} = ${fr(n, d)}.`, `0,[k1|${text.split(',')[1]}] = ${cf(n, d)}`]),
    hint: missing === 0
      ? `Ile cyfr stoi po przecinku, tyle zer ma mianownik. W ${text} po przecinku ${standsWord(places)}.`
      : `Zera zaraz po przecinku też liczysz. W ${text} po przecinku ${standsWord(places)}, więc mianownik to ${d}, a nie ${10 ** digits}.`,
  };
}

/** Ułamek dziesiętny mniejszy od 1 na zwykły nieskracalny o mianowniku d. Cztery kroki. */
function toCommonSteps(value: Decimal, d: number): InputStep[] {
  const target = 10 ** value.places, text = decimalText(value), g = target / d;
  return [
    ...play(
      ['Policz cyfry po przecinku', `W ${text} po przecinku ${standsWord(value.places)}, więc mianownik ma ${zerosWord(value.places)}: ${target}.`, `{{□/[k2|${target}]}}`],
      ['Zapisz z kreską ułamkową', `Licznik to liczba po przecinku${String(value.units).length < value.places ? ' bez zer z przodu' : ''}, czyli ${value.units}. Wychodzi ${text} = ${fr(value.units, target)}.`, `${text} = ${cf(value.units, target)}`],
      ['Znajdź, przez co skrócić', `Największa liczba, przez którą dzielą się bez reszty ${value.units} i ${target}, to ${g}. To ich NWD.`, `NWD([k1|${value.units}], [k2|${target}]) = [k3|${g}]`]),
    reduceStep(value.units, target, g),
  ];
}

/** Ułamek mniejszy od 1: zwykły na dziesiętny (rozszerzanie) i dziesiętny na nieskracalny (skracanie). */
function properAndDecimal(seed: number, random: RandomSource): InputTask {
  const toComma = random.int(0, 1) === 0;
  const [n, d] = randomDecimalFraction(random);
  const value = toDecimal(n, d), text = decimalText(value);
  const { target } = powerOfTenFor(d), k = target / d;
  if (toComma) {
    return {
      type: 'ulamki-l6-2', seed,
      prompt: `Zamień na ułamek dziesiętny:\n${fr(n, d)}`,
      fields: [{ kind: 'dec', label: 'Ułamek dziesiętny', answer: text, step: 2 }],
      steps: toDecimalSteps(n, d),
      hint: `${fr(n, d)} to nie ${n},${d}. Nie wstawiaj przecinka między licznik a mianownik. Najpierw potrzebujesz mianownika ${target}.`,
    };
  }
  return {
    type: 'ulamki-l6-2', seed,
    prompt: `Zamień na ułamek zwykły nieskracalny:\n${text}`,
    fields: [{ kind: 'frac', label: 'Ułamek', answer: [n, d], step: 3 }],
    steps: toCommonSteps(value, d),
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
    prompt: `Ustaw od najmniejszego do największego:\n${list.map(decimalText).join('; ')}`,
    fields: ['Najmniejszy', 'Środkowy', 'Największy'].map((label, index) => ({ kind: 'dec' as const, label, answer: decimalText(sorted[index]!), step: 2 })),
    steps: play(
      ['Wyrównaj liczbę cyfr', `Dopisz zera na końcu, żeby po przecinku były 3 cyfry: ${list.map((value) => value.places === 3 ? decimalText(value) : `${decimalText(value)} = ${decimalText(padded(value))}`).join('; ')}. Takie zera nie zmieniają liczby.`, list.map((value) => `${decimalText(value)}${value.places < 3 ? `[k3|${'0'.repeat(3 - value.places)}]` : ''}`).join('; ')],
      ['Ustaw liczby po dopisaniu zer', `Części przed przecinkiem są równe, więc porównujesz liczby po przecinku: ${sorted.map((value) => decimalText(padded(value))).join(' < ')}.`, sorted.map((value) => { const [whole, after] = decimalText(padded(value)).split(','); return `${whole},[k1|${after}]`; }).join(' < ')],
      ['Zapisz liczby z zadania', `Zera na końcu możesz opuścić: ${sorted.map(decimalText).join(' < ')}.`, sorted.map(decimalText).join(' < ')]),
    hint: `Więcej cyfr po przecinku nie znaczy, że liczba jest większa. Porównujesz dopiero po dopisaniu zer: ${decimalText(shortest)} = ${decimalText(padded(shortest))}.`,
  };
}

function mixedAndDecimal(seed: number, random: RandomSource): InputTask {
  const w = random.int(1, 9), [n, d] = randomDecimalFraction(random);
  const part = toDecimal(n, d), text = decimalText({ units: w * 10 ** part.places + part.units, places: part.places });
  if (random.int(0, 1) === 0) {
    return {
      type: 'ulamki-l6-2', seed,
      prompt: `Zamień na ułamek dziesiętny:\n${mx(w, n, d)}`,
      fields: [{ kind: 'dec', label: 'Ułamek dziesiętny', answer: text, step: 3 }],
      steps: [...toDecimalSteps(n, d), { label: 'Dopisz całości', text: `Część całkowita ${w} stoi przed przecinkiem: ${w} + ${decimalText(part)} = ${text}.`, line: `${cm(w, n, d)} = [k4|${w}],[k1|${text.split(',')[1]}]` }],
      hint: `Zamieniasz tylko część ułamkową ${fr(n, d)}. Część całkowita ${w} zostaje i stoi przed przecinkiem.`,
    };
  }
  return {
    type: 'ulamki-l6-2', seed,
    prompt: `Zamień na liczbę mieszaną i skróć część ułamkową:\n${text}`,
    fields: [{ kind: 'mixed', label: 'Liczba mieszana', answer: [w, n, d], step: 5 }],
    steps: [
      { label: 'Oddziel całości', text: `Przed przecinkiem stoi ${w}, to część całkowita. Zostaje ${decimalText(part)}.`, line: `[k4|${w}],[k1|${text.split(',')[1]}]` },
      ...toCommonSteps(part, d),
      { label: 'Zapisz razem', text: `Do części całkowitej ${w} dopisujesz ułamek. Wychodzi ${text} = ${mx(w, n, d)}.`, line: `${text} = ${cm(w, n, d)}` },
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
      { kind: 'dec', label: `${name1} (z przecinkiem)`, answer: decimalText(value), step: 2 },
      { kind: 'choice', label: 'Więcej', options: [name1, name2], answer: more, step: 4 },
    ],
    steps: [...toDecimalSteps(n, d), ...play(
      ['Wyrównaj liczbę cyfr', value.places === other.places ? `Po przecinku ${standsWord(places)} w obu liczbach, więc nic nie dopisujesz.` : `Dopisz zera na końcu, żeby po przecinku było tyle samo cyfr: ${value.places < places ? `${decimalText(value)} = ${decimalText(x)}` : `${decimalText(other)} = ${decimalText(y)}`}.`, `${decimalText(x)} … ${decimalText(y)}`],
      ['Porównaj', `${decimalText(x)} ${x.units > y.units ? '>' : '<'} ${decimalText(y)}, więc większą liczbę ma ${more}.`, `[k1|${decimalText(x)}] ${x.units > y.units ? '>' : '<'} [k1|${decimalText(y)}]`])],
    hint: `Porównujesz dopiero, gdy obie liczby są zapisane w ten sam sposób: ${decimalText(x)} i ${decimalText(y)}.`,
  };
}

/** Poziom 2: zamiany w obie strony, raz ułamek mniejszy od 1, raz liczba mieszana. */
export function generateLesson6Level2(seed: number): InputTask {
  const random = createRandom(seed);
  return pick(random, [properAndDecimal, mixedAndDecimal])(seed, random);
}

/** Poziom 3: porównywanie, czyli kolejność ułamków dziesiętnych albo kto więcej (z treścią). */
export function generateLesson6Level3(seed: number): InputTask {
  const random = createRandom(seed);
  return pick(random, [orderDecimals, whoHasMore])(seed, random);
}

/** „Sprawdź się” na końcu lekcji 6: dwa osobne zadania. */
export const lesson6Checks: InputTask[] = [
  {
    type: 'ulamki-l6-sprawdz', seed: 0,
    prompt: 'Ułamek zwykły {{3/5}} zamień na ułamek dziesiętny.',
    fields: [{ kind: 'dec', label: 'Ułamek dziesiętny', answer: '0,6', step: 2 }],
    steps: toDecimalSteps(3, 5),
    hint: '{{3/5}} to nie 3,5. Najpierw rozszerzasz ułamek do mianownika 10.',
  },
  {
    type: 'ulamki-l6-sprawdz', seed: 1,
    prompt: 'Ułamek dziesiętny 0,08 zamień na ułamek zwykły nieskracalny.',
    fields: [{ kind: 'frac', label: 'Ułamek zwykły', answer: [2, 25], step: 3 }],
    steps: toCommonSteps({ units: 8, places: 2 }, 25),
    hint: '0,08 to osiem setnych, a nie osiem dziesiątych. Osiem dziesiątych to 0,8.',
  },
];
