// Lekcja 12 działu Ułamki: „Wszystko naraz”. Specyfikacja: docs/content.md („Lekcja 12”).
// Zadania z lekcji 1–10 wymieszane, a na poziomie 3 także ułamki zwykłe i dziesiętne w jednym zadaniu.
import { decimalText, normalizeDecimal, padDecimal, type Decimal } from '../../lib/decimal';
import { lcm } from '../../lib/fraction';
import { createRandom, type RandomSource } from '../../lib/random';
import { play, type InputGenerator, type InputTask } from '../input-task';
import { generateLesson1Level1, generateLesson1Level2, generateLesson1Level3 } from './czym-jest-ulamek';
import { generateLesson10Level1, generateLesson10Level2, generateLesson10Level3 } from './dzialania-dziesietne';
import { generateLesson9Level1, generateLesson9Level2, generateLesson9Level3 } from './dzielenie';
import { generateLesson7Level1, generateLesson7Level2, generateLesson7Level3 } from './dodawanie-odejmowanie';
import { generateLesson8Level1, generateLesson8Level2, generateLesson8Level3 } from './mnozenie';
import { generateLesson5Level1, generateLesson5Level2, generateLesson5Level3 } from './porownywanie';
import { generateLesson3Level1, generateLesson3Level2, generateLesson3Level3 } from './rozszerzanie';
import { generateLesson4Level1, generateLesson4Level2, generateLesson4Level3 } from './skracanie';
import { generateLesson6Level1, generateLesson6Level2, generateLesson6Level3, randomDecimalFraction, toDecimal, toDecimalSteps } from './ulamki-dziesietne';
import { generateLesson2Level1, generateLesson2Level2, generateLesson2Level3 } from './wlasciwe-niewlasciwe-mieszane';
import { cf, columnPicture, commonDenominatorSteps, coprimeBelow, drawUntil, expandStep, fr, MAX_DENOMINATOR, pick, pickPerson, resultField, simplifySteps, SIMPLEST, type Pair } from './shared';

const EASY: InputGenerator[] = [generateLesson1Level1, generateLesson2Level1, generateLesson3Level1, generateLesson4Level1, generateLesson5Level1, generateLesson6Level1, generateLesson7Level1, generateLesson8Level1, generateLesson9Level1, generateLesson10Level1];
const MEDIUM: InputGenerator[] = [generateLesson1Level2, generateLesson2Level2, generateLesson3Level2, generateLesson4Level2, generateLesson5Level2, generateLesson6Level2, generateLesson7Level2, generateLesson8Level2, generateLesson9Level2, generateLesson10Level2];
const HARD: InputGenerator[] = [generateLesson1Level3, generateLesson2Level3, generateLesson3Level3, generateLesson4Level3, generateLesson5Level3, generateLesson6Level3, generateLesson7Level3, generateLesson8Level3, generateLesson9Level3, generateLesson10Level3];

function fromLessons(type: string, seed: number, random: RandomSource, pool: InputGenerator[]): InputTask {
  return { ...pick(random, pool)(random.int(1, 999999)), type, seed };
}

/** Poziom 1: łatwe zadania z lekcji 1–10. */
export function generateLesson12Level1(seed: number): InputTask {
  return fromLessons('ulamki-l12-1', seed, createRandom(seed), EASY);
}

/** Poziom 2: średnie zadania z lekcji 1–10. */
export function generateLesson12Level2(seed: number): InputTask {
  return fromLessons('ulamki-l12-2', seed, createRandom(seed), MEDIUM);
}

/** Ułamki, które uczeń łatwo zamienia w obie strony (0,5 = 1/2, 0,25 = 1/4…). */
const FRIENDLY: Pair[] = [[1, 10], [3, 10], [7, 10], [9, 10], [1, 5], [2, 5], [3, 5], [4, 5], [1, 2], [1, 4], [3, 4]];
const friendlyDecimal = ([n, d]: Pair): Decimal => normalizeDecimal({ units: n * 100 / d, places: 2 });

/** Zwykły i dziesiętny razem, wynik z przecinkiem. */
function joinedDecimal(seed: number, random: RandomSource): InputTask {
  const plus = random.int(0, 1) === 0, op = plus ? '+' : '−';
  const { n, d, b } = drawUntil(() => {
    const [p, q] = randomDecimalFraction(random);
    return { n: p, d: q, b: normalizeDecimal({ units: random.int(5, 250), places: 2 }) };
  }, (value) => {
    const x = padDecimal(toDecimal(value.n, value.d), 3).units, y = padDecimal(value.b, 3).units;
    return value.b.places > 0 && (plus ? (x + y) % 1000 !== 0 : y > x && (y - x) % 1000 !== 0);
  }, { n: 3, d: 4, b: { units: 12, places: 1 } });
  const x = toDecimal(n, d), places = Math.max(x.places, b.places);
  const [left, right] = (plus ? [x, b] : [b, x]).map((value) => padDecimal(value, places)) as [Decimal, Decimal];
  const raw: Decimal = { units: plus ? left.units + right.units : left.units - right.units, places }, result = normalizeDecimal(raw);
  return {
    type: 'ulamki-l12-3', seed,
    prompt: `Oblicz: ${plus ? `${fr(n, d)} + ${decimalText(b)}` : `${decimalText(b)} − ${fr(n, d)}`}. Wynik zapisz z przecinkiem.`,
    fields: [{ kind: 'dec', label: 'Wynik', answer: decimalText(result), step: 4 }],
    steps: [
      ...toDecimalSteps(n, d),
      ...play(
        ['Wyrównaj liczbę cyfr po przecinku', x.places === b.places ? `Obie liczby mają po przecinku tyle samo cyfr, więc nic nie dopisujesz: ${decimalText(left)} ${op} ${decimalText(right)}.` : `Dopisz zera na końcu krótszej liczby. Liczysz ${decimalText(left)} ${op} ${decimalText(right)}.`, `${decimalText(left)} ${op} ${decimalText(right)}`],
        [plus ? 'Dodaj' : 'Odejmij', `Przecinek stoi pod przecinkiem. ${decimalText(left)} ${op} ${decimalText(right)} = ${decimalText(raw)}${raw.places !== result.places ? ` = ${decimalText(result)}` : ''}.`, `${decimalText(left)} ${op} ${decimalText(right)} = [k1|${decimalText(result)}]`, columnPicture(...(plus ? [x, op, b] as const : [b, op, x] as const))]),
    ],
    hint: `Najpierw zapisz obie liczby w ten sam sposób: ${fr(n, d)} = ${decimalText(x)}. Dopiero potem licz.`,
  };
}

/** Ułamek, którego nie da się zapisać dokładnie z przecinkiem: liczysz na zwykłych. */
function joinedCommon(seed: number, random: RandomSource): InputTask {
  const plus = random.int(0, 1) === 0, op = plus ? '+' : '−';
  const { p, d, q } = drawUntil(() => {
    const m = pick(random, [3, 6, 7, 9, 12]);
    return { p: coprimeBelow(random, m), d: m, q: pick(random, FRIENDLY) };
  }, (value) => {
    const common = lcm(value.d, value.q[1]), a = value.p * common / value.d, b = value.q[0] * common / value.q[1];
    return common <= MAX_DENOMINATOR && (plus ? a + b !== common : a > b);
  }, { p: 2, d: 3, q: [1, 2] as Pair });
  const common = lcm(d, q[1]), a = p * common / d, b = q[0] * common / q[1], n = plus ? a + b : a - b;
  const value = friendlyDecimal(q), target = 10 ** value.places;
  const steps = [
    ...play(
      ['Wybierz jeden zapis', `Mianownika ${d} nie rozszerzysz do 10, 100 ani 1000, więc liczysz na ułamkach zwykłych.`, `${cf(p, d)} ${op} ${decimalText(value)}`],
      ['Zamień drugą liczbę na ułamek zwykły', `${decimalText(value)} = ${fr(value.units, target)}${target === q[1] ? '' : ` = ${fr(...q)}`}.`, `${decimalText(value)} = ${cf(value.units, target)}${target === q[1] ? '' : ` = ${cf(...q)}`}`]),
    ...commonDenominatorSteps([d, q[1]]),
    expandStep('Rozszerz pierwszy ułamek', p, d, common),
    expandStep('Rozszerz drugi ułamek', q[0], q[1], common),
    ...play([plus ? 'Dodaj liczniki' : 'Odejmij liczniki', `${a} ${op} ${b} = ${n}. Mianownik ${common} zostaje: ${fr(n, common)}.`, `${cf(a, common)} ${op} ${cf(b, common)} = ${cf(n, common)}`]),
    ...simplifySteps(n, common),
  ];
  return {
    type: 'ulamki-l12-3', seed,
    prompt: `Oblicz: ${fr(p, d)} ${op} ${decimalText(value)}. ${SIMPLEST}`,
    fields: [resultField('Wynik', n, common, steps.length - 1)],
    steps,
    hint: `Nie zamieniaj ${fr(p, d)} na liczbę z przecinkiem. Cyfry po przecinku nigdy by się nie skończyły, a po zaokrągleniu wynik byłby niedokładny.`,
  };
}

/** Pieniądze: najpierw ułamek z całości, potem ułamek dziesiętny z tego, co zostało. */
function twoPurchases(seed: number, random: RandomSource): InputTask {
  const { name, she } = pickPerson(random);
  const { sum, d, p, second } = drawUntil(() => {
    const m = pick(random, [2, 3, 4, 5, 6]);
    return { sum: 10 * random.int(4, 24), d: m, p: coprimeBelow(random, m), second: pick(random, FRIENDLY) };
  }, (value) => value.sum % value.d === 0 && ((value.sum - value.sum / value.d * value.p) * value.second[0]) % value.second[1] === 0, { sum: 60, d: 3, p: 1, second: [1, 4] as Pair });
  const book = sum / d * p, left = sum - book, gift = left * second[0] / second[1], end = left - gift;
  const share = decimalText(friendlyDecimal(second)), spent = she ? 'wydała' : 'wydał';
  return {
    type: 'ulamki-l12-3', seed,
    prompt: `${name} ${she ? 'miała' : 'miał'} ${sum} zł. Na książkę ${spent} ${fr(p, d)} tej kwoty, a na prezent ${share} tego, co zostało. Ile złotych ma teraz?`,
    fields: [{ kind: 'num', label: 'Zostało (zł)', answer: end, step: 4 }],
    steps: play(
      ['Policz jedną część kwoty', `Mianownik to ${d}, więc dzielisz całą kwotę na ${d}, czyli ${sum} : ${d} = ${sum / d}.`, `${sum} : [k2|${d}] = ${sum / d}`],
      ['Policz cenę książki', `Licznik to ${p}, więc bierzesz ${p} razy po ${sum / d}. ${p} · ${sum / d} = ${book}. Książka kosztuje ${book} zł.`, `[k1|${p}] · ${sum / d} = ${book}`],
      ['Policz, ile zostało po książce', `${sum} − ${book} = ${left}.`, `${sum} − ${book} = [k3|${left}]`],
      ['Policz cenę prezentu', `Bierzesz ${share} z tego, co zostało. ${share} · ${left} = ${gift}. Prezent kosztuje ${gift} zł.`, `${share} · [k3|${left}] = ${gift}`],
      ['Odejmij cenę prezentu', `${left} − ${gift} = ${end}. Tyle złotych zostało na końcu.`, `[k3|${left}] − ${gift} = ${end}`]),
    hint: `${share} liczysz z ${left} zł, czyli z tego, co zostało, a nie z ${sum} zł.`,
  };
}

/** Poziom 3: trudne zadania z lekcji 1–10 albo ułamki zwykłe i dziesiętne w jednym zadaniu. */
export function generateLesson12Level3(seed: number): InputTask {
  const random = createRandom(seed);
  if (random.int(0, 1) === 0) return fromLessons('ulamki-l12-3', seed, random, HARD);
  return pick(random, [joinedDecimal, joinedCommon, twoPurchases])(seed, random);
}

/** „Sprawdź się” na końcu lekcji 12. */
export const lesson12Checks: InputTask[] = [{
  type: 'ulamki-l12-sprawdz', seed: 0,
  prompt: 'Oblicz {{1/4}} + 0,5. Wynik zapisz najpierw z przecinkiem, a potem jako ułamek zwykły nieskracalny.',
  fields: [
    { kind: 'dec', label: 'Z przecinkiem', answer: '0,75', step: 4 },
    { kind: 'frac', label: 'Ułamek nieskracalny', answer: [3, 4], step: 7 },
  ],
  steps: [
    ...toDecimalSteps(1, 4),
    ...play(
      ['Wyrównaj liczbę cyfr po przecinku', 'Dopisz zero na końcu, żeby po przecinku stały 2 cyfry: 0,5 = 0,50.', '0,25 + 0,5[k2|0]'],
      ['Dodaj', 'Przecinek stoi pod przecinkiem. 0,25 + 0,50 = 0,75.', '0,25 + 0,50 = [k1|0,75]', columnPicture({ units: 25, places: 2 }, '+', { units: 5, places: 1 })],
      ['Zapisz z kreską ułamkową', 'W 0,75 po przecinku stoją 2 cyfry, więc mianownik to 100. Wychodzi 0,75 = {{75/100}}.', '0,75 = {{*75/100}}']),
    ...simplifySteps(75, 100),
  ],
  hint: 'Nie dodasz liczb zapisanych na dwa różne sposoby. Najpierw wybierz jeden zapis dla obu.',
}];
