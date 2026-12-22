// Lekcja 10 działu Ułamki: „Działania na ułamkach dziesiętnych”. Specyfikacja: docs/content.md („Lekcja 10”).
import { decimalText, normalizeDecimal, padDecimal, type Decimal } from '../../lib/decimal';
import { plural } from '../../lib/fraction-words';
import { createRandom, type RandomSource } from '../../lib/random';
import { play, type InputStep, type InputTask } from '../input-task';
import { columnPicture, digitsWord, drawUntil, pick, pickPerson, zerosWord } from './shared';

/** Liczba z podaną liczbą cyfr po przecinku, bez zera na końcu. */
function randomDecimal(random: RandomSource, places: number, max: number): Decimal {
  return { units: drawUntil(() => random.int(1, max * 10 ** places - 1), (value) => places === 0 || value % 10 !== 0, 15), places };
}

const isWhole = (value: Decimal) => normalizeDecimal(value).places === 0;

/** „0,20 = 0,2”, a gdy nie ma zer na końcu, samo „0,24”. */
function withoutZeros(raw: Decimal): string {
  const short = normalizeDecimal(raw);
  return short.places === raw.places ? decimalText(raw) : `${decimalText(raw)} = ${decimalText(short)}`;
}

/** Liczba z cyframi po przecinku w kolorze k. */
function afterComma(value: Decimal, color: number): string {
  const [whole, after] = decimalText(value).split(',');
  return after ? `${whole},[k${color}|${after}]` : whole!;
}

/** Dodawanie i odejmowanie w trzech krokach, ze słupkiem. */
function sumSteps(a: Decimal, op: '+' | '−', b: Decimal): InputStep[] {
  const places = Math.max(a.places, b.places), x = padDecimal(a, places), y = padDecimal(b, places);
  const raw: Decimal = { units: op === '+' ? x.units + y.units : x.units - y.units, places };
  const padded = [[a, x], [b, y]].filter(([short]) => short!.places < places).map(([short, long]) => `${decimalText(short!)} = ${decimalText(long!)}`).join(', ');
  const withZeros = (value: Decimal) => value.places === places ? decimalText(value) : `${decimalText(value)}${value.places === 0 ? ',' : ''}[k2|${'0'.repeat(places - value.places)}]`;
  return play(
    ['Wyrównaj liczbę cyfr po przecinku', padded === ''
      ? `W obu liczbach po przecinku ${plural(places, 'stoi', 'stoją', 'stoi')} ${digitsWord(places)}, więc nic nie dopisujesz.`
      : `Dopisz zera na końcu, żeby po przecinku ${plural(places, 'stała', 'stały', 'stało')} ${digitsWord(places)}: ${padded}.`, `${withZeros(a)} ${op} ${withZeros(b)}`],
    ['Zapisz jedną liczbę pod drugą', `Przecinek stoi pod przecinkiem. Wtedy części dziesiąte są pod dziesiątymi, a jedności pod jednościami: ${decimalText(x)} ${op} ${decimalText(y)}.`, `${decimalText(x)} ${op} ${decimalText(y)}`],
    [op === '+' ? 'Dodaj' : 'Odejmij', `Liczysz od prawej strony, kolumna po kolumnie, jak na liczbach naturalnych. Przecinek w wyniku stawiasz pod przecinkami. ${decimalText(x)} ${op} ${decimalText(y)} = ${withoutZeros(raw)}.`, `${decimalText(x)} ${op} ${decimalText(y)} = [k1|${decimalText(normalizeDecimal(raw))}]`, columnPicture(a, op, b)]);
}

/** Mnożenie w trzech krokach. */
function productSteps(a: Decimal, b: Decimal): InputStep[] {
  const raw: Decimal = { units: a.units * b.units, places: a.places + b.places };
  const missing = raw.places + 1 - String(raw.units).length;
  return play(
    ['Pomnóż bez przecinków', `Na razie udajesz, że przecinków nie ma: ${a.units} · ${b.units} = ${raw.units}.`, `${a.units} · ${b.units} = ${raw.units}`],
    ['Policz cyfry po przecinku', `Pierwsza liczba ma po przecinku ${plural(a.places, 'jedną cyfrę', digitsWord(a.places), digitsWord(a.places))}, druga ${plural(b.places, 'jedną cyfrę', digitsWord(b.places), digitsWord(b.places))}. Razem ${a.places} + ${b.places} = ${raw.places}.`, `${afterComma(a, 1)} · ${afterComma(b, 2)}`],
    ['Postaw przecinek', `W wyniku po przecinku ${plural(raw.places, 'stoi', 'stoją', 'stoi')} ${digitsWord(raw.places)}. Odliczasz je od prawej strony.${missing > 1 ? ` Liczba ${raw.units} ma za mało cyfr, więc z przodu dopisujesz zera.` : missing === 1 ? ' Przed przecinkiem nic nie zostało, więc piszesz tam 0.' : ''} Wychodzi ${withoutZeros(raw)}.`, `${decimalText(a)} · ${decimalText(b)} = ${afterComma(raw, 3)}`]);
}

/** Dzielenie przez liczbę z przecinkiem w trzech krokach. */
function quotientSteps(a: Decimal, b: Decimal, q: string): InputStep[] {
  const factor = 10 ** b.places, moved = decimalText(normalizeDecimal({ units: a.units * factor, places: a.places })), [A, B] = [decimalText(a), decimalText(b)];
  return play(
    ['Policz cyfry po przecinku w drugiej liczbie', `W ${B} po przecinku ${plural(b.places, 'stoi', 'stoją', 'stoi')} ${digitsWord(b.places)}. Żeby usunąć przecinek, mnożysz przez ${factor}.`, `${A} : ${afterComma(b, 2)}`],
    [`Pomnóż obie liczby przez ${factor}`, `Obie liczby mnożysz przez ${factor}, czyli ${A} : ${B} = ${moved} : ${b.units}. Wynik dzielenia się wtedy nie zmienia.`, `${A} : ${B} = [k1|${moved}] : [k2|${b.units}]`],
    ['Podziel', `${moved} : ${b.units} = ${q}. Sprawdź: ${q} · ${B} = ${A}.`, `[k1|${moved}] : [k2|${b.units}] = ${q}`]);
}

/** Poziom 1: dodawanie i odejmowanie. */
export function generateLesson10Level1(seed: number): InputTask {
  const random = createRandom(seed);
  const plus = random.int(0, 1) === 0, op = plus ? '+' : '−';
  const samePlaces = random.int(1, 4) === 1;
  const { a, b } = drawUntil(() => ({ a: randomDecimal(random, random.int(0, 2), 20), b: randomDecimal(random, random.int(1, 3), 10) }), (value) => {
    const places = Math.max(value.a.places, value.b.places), x = padDecimal(value.a, places).units, y = padDecimal(value.b, places).units;
    return samePlaces === (value.a.places === value.b.places) && (plus || x > y) && !isWhole({ units: plus ? x + y : x - y, places });
  }, { a: { units: 35, places: 1 }, b: { units: 127, places: 2 } });
  const places = Math.max(a.places, b.places), x = padDecimal(a, places), y = padDecimal(b, places);
  const raw: Decimal = { units: plus ? x.units + y.units : x.units - y.units, places };
  const padded = [[a, x], [b, y]].filter(([short]) => short!.places < places).map(([short, long]) => `${decimalText(short!)} = ${decimalText(long!)}`).join(', ');
  return {
    type: 'ulamki-l10-1', seed,
    prompt: `Oblicz: ${decimalText(a)} ${op} ${decimalText(b)}`,
    fields: [{ kind: 'dec', label: 'Wynik', answer: decimalText(normalizeDecimal(raw)), step: 2 }],
    steps: sumSteps(a, op, b),
    hint: samePlaces
      ? `Przecinek w wyniku ${decimalText(raw)} stoi dokładnie pod przecinkami liczb ${decimalText(a)} i ${decimalText(b)}.`
      : `Nie wyrównuj liczb do prawej strony. Przecinek stoi pod przecinkiem, dlatego dopisujesz zera: ${padded}.`,
  };
}

function multiplyTask(seed: number, random: RandomSource): InputTask {
  const { a, b } = drawUntil(() => ({ a: { units: random.int(2, 49), places: random.int(1, 2) }, b: { units: random.int(2, 12), places: random.int(1, 2) } }),
    (v) => v.a.units % 10 !== 0 && v.b.units % 10 !== 0 && v.a.places + v.b.places <= 3 && !isWhole({ units: v.a.units * v.b.units, places: v.a.places + v.b.places }),
    { a: { units: 12, places: 1 }, b: { units: 3, places: 1 } });
  const raw: Decimal = { units: a.units * b.units, places: a.places + b.places };
  return {
    type: 'ulamki-l10-2', seed,
    prompt: `Oblicz: ${decimalText(a)} · ${decimalText(b)}`,
    fields: [{ kind: 'dec', label: 'Wynik', answer: decimalText(normalizeDecimal(raw)), step: 2 }],
    steps: productSteps(a, b),
    hint: `Cyfry po przecinku liczysz w obu liczbach razem, tutaj ${raw.places}. Przed mnożeniem nie wyrównujesz liczby cyfr po przecinku. To robisz tylko przy dodawaniu i odejmowaniu.`,
  };
}

function divideTask(seed: number, random: RandomSource): InputTask {
  const { q, b } = drawUntil(() => ({ q: { units: random.int(2, 60), places: random.int(0, 1) }, b: { units: random.int(2, 12), places: random.int(1, 2) } }),
    (v) => v.b.units % 10 !== 0 && (v.q.places === 0 || v.q.units % 10 !== 0) && !isWhole({ units: v.q.units * v.b.units, places: v.q.places + v.b.places }),
    { q: { units: 14, places: 0 }, b: { units: 3, places: 1 } });
  const a = normalizeDecimal({ units: q.units * b.units, places: q.places + b.places });
  const factor = 10 ** b.places;
  const [A, B, Q] = [a, b, q].map(decimalText) as [string, string, string];
  return {
    type: 'ulamki-l10-2', seed,
    prompt: `Oblicz: ${A} : ${B}`,
    fields: [{ kind: 'dec', label: 'Wynik', answer: Q, step: 2 }],
    steps: quotientSteps(a, b, Q),
    hint: `Przez ${factor} mnożysz obie liczby, nie tylko drugą. Wtedy wynik dzielenia się nie zmienia.`,
  };
}

function powerOfTenTask(seed: number, random: RandomSource): InputTask {
  const times = random.int(0, 1) === 0, zeros = random.int(1, 3), power = 10 ** zeros, op = times ? '·' : ':';
  const a = times ? randomDecimal(random, random.int(1, 3), 20) : randomDecimal(random, random.int(0, 1), 100);
  const text = decimalText(a);
  const result = decimalText(normalizeDecimal(times ? timesPowerOfTen(a, zeros) : { units: a.units, places: a.places + zeros }));
  return {
    type: 'ulamki-l10-2', seed,
    prompt: `Oblicz: ${text} ${op} ${power}`,
    fields: [{ kind: 'dec', label: 'Wynik', answer: result, step: 1 }],
    steps: play(
      ['Policz zera', `${power} ma ${zerosWord(zeros)}, więc przecinek przesuwasz o ${zeros} ${plural(zeros, 'miejsce', 'miejsca', 'miejsc')} w ${times ? 'prawo' : 'lewo'}.`, `${text} ${op} 1[k3|${'0'.repeat(zeros)}]`],
      ['Przesuń przecinek', `${times ? 'Mnożysz, więc liczba rośnie' : 'Dzielisz, więc liczba maleje'}. ${text} ${op} ${power} = ${result}. Gdy brakuje cyfr, dopisujesz zera.`, `${text} ${op} ${power} = [k1|${result}]`]),
    hint: times
      ? `Po pomnożeniu przez ${power} liczba ma być większa niż ${text}, więc przecinek idzie w prawo.`
      : `Po podzieleniu przez ${power} liczba ma być mniejsza niż ${text}, więc przecinek idzie w lewo.`,
  };
}

/** Mnożenie przez 10, 100, 1000. */
function timesPowerOfTen(value: Decimal, zeros: number): Decimal {
  return { units: value.units * 10 ** zeros, places: value.places };
}

/** Poziom 2: mnożenie, dzielenie, mnożenie i dzielenie przez 10, 100, 1000. */
export function generateLesson10Level2(seed: number): InputTask {
  const random = createRandom(seed);
  return pick(random, [multiplyTask, divideTask, powerOfTenTask])(seed, random);
}

/** Kwota w złotych: 345 groszy → „3,45”, 500 groszy → „5”. */
const money = (grosze: number) => (grosze % 100 === 0 ? String(grosze / 100) : decimalText({ units: grosze, places: 2 }));

function shoppingTask(seed: number, random: RandomSource): InputTask {
  const { name } = pickPerson(random);
  const [one, few, many] = pick(random, [['Zeszyt', 'zeszyty', 'zeszytów'], ['Sok', 'soki', 'soków'], ['Długopis', 'długopisy', 'długopisów'], ['Bułka', 'bułki', 'bułek']] as const);
  const { price, count } = drawUntil(() => ({ price: 5 * random.int(25, 140), count: random.int(2, 6) }),
    (v) => v.price % 100 !== 0 && v.price * v.count < 4800 && (v.price * v.count) % 100 !== 0, { price: 345, count: 3 });
  const total = price * count, banknote = [10, 20, 50].find((value) => value * 100 > total)!, change = banknote * 100 - total;
  return {
    type: 'ulamki-l10-3', seed,
    prompt: `${one} kosztuje ${money(price)} zł. ${name} kupuje ${count} ${plural(count, one, few, many)} i płaci banknotem ${banknote} zł. Ile reszty dostanie?`,
    fields: [{ kind: 'dec', label: 'Reszta (zł)', answer: money(change), step: 2 }],
    steps: play(
      ['Policz cenę zakupów', `Jedna sztuka kosztuje ${money(price)} zł, a sztuk jest ${count}. Mnożysz: ${count} · ${money(price)} = ${money(total)}.`, `${count} · ${money(price)} = [k1|${money(total)}]`],
      ['Dopisz zera do banknotu', `Reszta to banknot minus cena zakupów. ${banknote} zł zapisujesz z groszami: ${banknote} = ${banknote},00.`, `${banknote},[k2|00] − ${money(total)}`],
      ['Odejmij', `${banknote},00 − ${money(total)} = ${money(change)}. Tyle złotych reszty.`, `${banknote},00 − ${money(total)} = [k1|${money(change)}]`, columnPicture({ units: banknote, places: 0 }, '−', { units: total, places: 2 })]),
    hint: `Od ${banknote} zł odejmujesz cenę wszystkich zakupów, czyli ${money(total)} zł, a nie cenę jednej sztuki.`,
  };
}

function weightTask(seed: number, random: RandomSource): InputTask {
  const { name } = pickPerson(random);
  const item = pick(random, ['Jabłka', 'Pomidory', 'Gruszki', 'Banany']);
  const { p, kg } = drawUntil(() => ({ p: random.int(25, 120), kg: random.int(5, 35) }),
    (v) => v.kg % 10 !== 0 && v.p % 10 !== 0 && (v.p * v.kg) % 100 !== 0, { p: 46, kg: 13 }); // cena w dziesiątkach groszy, waga w 0,1 kg
  const price = decimalText({ units: p * 10, places: 2 }), short = decimalText({ units: p, places: 1 }), weight = decimalText({ units: kg, places: 1 });
  const raw: Decimal = { units: p * kg, places: 2 };
  return {
    type: 'ulamki-l10-3', seed,
    prompt: `${item} kosztują ${price} zł za kilogram. ${name} kupuje ${weight} kg. Ile złotych zapłaci?`,
    fields: [{ kind: 'dec', label: 'Do zapłaty (zł)', answer: decimalText(normalizeDecimal(raw)), step: 3 }],
    steps: [
      ...play(['Zapisz działanie', `Mnożysz cenę za kilogram przez liczbę kilogramów. Zero na końcu ceny możesz opuścić: ${price} = ${short}. Liczysz ${short} · ${weight}.`, `${short} · ${weight}`]),
      ...productSteps({ units: p, places: 1 }, { units: kg, places: 1 }),
    ],
    hint: `${weight} kg to ${kg > 10 ? 'więcej' : 'mniej'} niż 1 kg, więc zapłata też jest ${kg > 10 ? 'większa' : 'mniejsza'} niż ${price} zł. Tak sprawdzisz, czy przecinek stoi w dobrym miejscu.`,
  };
}

function portionsTask(seed: number, random: RandomSource): InputTask {
  const { piece, count } = drawUntil(() => ({ piece: pick(random, [15, 25, 35, 40, 45, 60, 75, 80, 120, 125, 150]), count: random.int(4, 20) }),
    (v) => (v.piece * v.count) % 100 !== 0 && v.piece * v.count > 100 && v.piece * v.count <= 1500, { piece: 75, count: 6 });
  const size = normalizeDecimal({ units: piece, places: 2 }), length = normalizeDecimal({ units: piece * count, places: 2 });
  const factor = 10 ** size.places, [L, S] = [decimalText(length), decimalText(size)];
  const [prompt, label] = pick<[string, string]>(random, [
    [`Sznurek ma ${L} m. Tniesz go na kawałki po ${S} m. Ile kawałków wyjdzie?`, 'Kawałków'],
    [`Masz ${L} litra wody. Do każdej butelki wlewasz ${S} litra. Ile butelek napełnisz?`, 'Butelek'],
    [`Masz ${L} kg mąki. Na jeden chleb potrzeba ${S} kg. Na ile chlebów wystarczy?`, 'Chlebów'],
  ]);
  return {
    type: 'ulamki-l10-3', seed, prompt,
    fields: [{ kind: 'num', label, answer: count, step: 3 }],
    steps: [
      ...play(['Zapisz działanie', `Pytanie brzmi: ile razy ${S} mieści się w ${L}? To dzielenie: ${L} : ${S}.`, `${L} : ${S}`]),
      ...quotientSteps(length, size, String(count)),
    ],
    hint: `Przez ${factor} mnożysz obie liczby: ${L} i ${S}. Gdy pomnożysz tylko jedną, wynik będzie zły.`,
  };
}

/** Poziom 3: zadania z treścią (zakupy z resztą, cena za kilogram, dzielenie na porcje). */
export function generateLesson10Level3(seed: number): InputTask {
  const random = createRandom(seed);
  return pick(random, [shoppingTask, weightTask, portionsTask])(seed, random);
}

/** „Sprawdź się” na końcu lekcji 10: trzy osobne zadania. */
export const lesson10Checks: InputTask[] = [
  {
    type: 'ulamki-l10-sprawdz', seed: 0,
    prompt: 'Oblicz: 2,5 + 0,75',
    fields: [{ kind: 'dec', label: 'Wynik', answer: '3,25', step: 2 }],
    steps: sumSteps({ units: 25, places: 1 }, '+', { units: 75, places: 2 }),
    hint: 'Nie wyrównuj liczb do prawej strony. Przecinek stoi pod przecinkiem, więc dopisujesz zero: 2,5 = 2,50.',
  },
  {
    type: 'ulamki-l10-sprawdz', seed: 1,
    prompt: 'Oblicz: 0,4 · 0,6',
    fields: [{ kind: 'dec', label: 'Wynik', answer: '0,24', step: 2 }],
    steps: productSteps({ units: 4, places: 1 }, { units: 6, places: 1 }),
    hint: '0,4 · 0,6 to 0,24, a nie 2,4. Obie liczby są mniejsze od 1, więc wynik jest mniejszy od każdej z nich.',
  },
  {
    type: 'ulamki-l10-sprawdz', seed: 2,
    prompt: 'Oblicz: 3,6 : 0,9',
    fields: [{ kind: 'dec', label: 'Wynik', answer: '4', step: 2 }],
    steps: quotientSteps({ units: 36, places: 1 }, { units: 9, places: 1 }, '4'),
    hint: 'Przez 10 mnożysz obie liczby, nie tylko drugą.',
  },
];
