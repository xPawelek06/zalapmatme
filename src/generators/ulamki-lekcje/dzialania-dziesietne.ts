// Lekcja 10 działu Ułamki: „Działania na ułamkach dziesiętnych”. Specyfikacja: docs/content.md („Lekcja 10”).
import { decimalText, normalizeDecimal, padDecimal, type Decimal } from '../../lib/decimal';
import { plural } from '../../lib/fraction-words';
import { createRandom, type RandomSource } from '../../lib/random';
import type { InputTask } from '../input-task';
import { digitsWord, drawUntil, pick, pickPerson, zerosWord } from './shared';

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
    fields: [{ kind: 'dec', label: 'Wynik', answer: decimalText(normalizeDecimal(raw)), step: 1 }],
    steps: [
      { label: 'Wyrównaj liczbę cyfr po przecinku', text: samePlaces
        ? `W obu liczbach po przecinku ${plural(places, 'stoi', 'stoją', 'stoi')} ${digitsWord(places)}, więc nic nie dopisujesz.`
        : `Dopisz zera na końcu, żeby po przecinku ${plural(places, 'stała', 'stały', 'stało')} ${digitsWord(places)}: ${padded}.` },
      { label: plus ? 'Dodaj' : 'Odejmij', text: `Zapisz przecinek pod przecinkiem: ${decimalText(x)} ${op} ${decimalText(y)} = ${withoutZeros(raw)}.` },
    ],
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
  const tooShort = String(raw.units).length < raw.places;
  return {
    type: 'ulamki-l10-2', seed,
    prompt: `Oblicz: ${decimalText(a)} · ${decimalText(b)}`,
    fields: [{ kind: 'dec', label: 'Wynik', answer: decimalText(normalizeDecimal(raw)), step: 2 }],
    steps: [
      { label: 'Pomnóż bez przecinków', text: `${a.units} · ${b.units} = ${raw.units}.` },
      { label: 'Policz cyfry po przecinku', text: `W obu liczbach razem: ${a.places} + ${b.places} = ${raw.places}.` },
      { label: 'Postaw przecinek', text: `W wyniku po przecinku ${plural(raw.places, 'stoi', 'stoją', 'stoi')} ${digitsWord(raw.places)}${tooShort ? `. Liczba ${raw.units} ma za mało cyfr, więc z przodu dopisujesz zera` : ''}: ${withoutZeros(raw)}.` },
    ],
    hint: `Cyfry po przecinku liczysz w obu liczbach razem, tutaj ${raw.places}. Przed mnożeniem nie wyrównujesz liczby cyfr po przecinku. To robisz tylko przy dodawaniu i odejmowaniu.`,
  };
}

function divideTask(seed: number, random: RandomSource): InputTask {
  const { q, b } = drawUntil(() => ({ q: { units: random.int(2, 60), places: random.int(0, 1) }, b: { units: random.int(2, 12), places: random.int(1, 2) } }),
    (v) => v.b.units % 10 !== 0 && (v.q.places === 0 || v.q.units % 10 !== 0) && !isWhole({ units: v.q.units * v.b.units, places: v.q.places + v.b.places }),
    { q: { units: 14, places: 0 }, b: { units: 3, places: 1 } });
  const a = normalizeDecimal({ units: q.units * b.units, places: q.places + b.places });
  const factor = 10 ** b.places, moved = normalizeDecimal({ units: a.units * factor, places: a.places });
  const [A, B, Q] = [a, b, q].map(decimalText) as [string, string, string];
  return {
    type: 'ulamki-l10-2', seed,
    prompt: `Oblicz: ${A} : ${B}`,
    fields: [{ kind: 'dec', label: 'Wynik', answer: Q, step: 1 }],
    steps: [
      { label: 'Usuń przecinek z drugiej liczby', text: `W ${B} po przecinku ${plural(b.places, 'stoi', 'stoją', 'stoi')} ${digitsWord(b.places)}, więc obie liczby mnożysz przez ${factor}, czyli ${A} : ${B} = ${decimalText(moved)} : ${b.units}.` },
      { label: 'Podziel', text: `${decimalText(moved)} : ${b.units} = ${Q}. Sprawdź: ${Q} · ${B} = ${A}.` },
    ],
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
    steps: [
      { label: 'Policz zera', text: `${power} ma ${zerosWord(zeros)}, więc przecinek przesuwasz o ${zeros} ${plural(zeros, 'miejsce', 'miejsca', 'miejsc')} w ${times ? 'prawo' : 'lewo'}.` },
      { label: 'Przesuń przecinek', text: `${text} ${op} ${power} = ${result}. Gdy brakuje cyfr, dopisujesz zera.` },
    ],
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
    fields: [{ kind: 'dec', label: 'Reszta (zł)', answer: money(change), step: 1 }],
    steps: [
      { label: 'Policz cenę zakupów', text: `${count} · ${money(price)} = ${money(total)}.` },
      { label: 'Odejmij od banknotu', text: `${banknote},00 − ${money(total)} = ${money(change)}.` },
    ],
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
    fields: [{ kind: 'dec', label: 'Do zapłaty (zł)', answer: decimalText(normalizeDecimal(raw)), step: 2 }],
    steps: [
      { label: 'Zapisz działanie', text: `Mnożysz cenę za kilogram przez liczbę kilogramów. Zero na końcu ceny możesz opuścić: ${price} = ${short}. Liczysz ${short} · ${weight}.` },
      { label: 'Pomnóż bez przecinków', text: `${p} · ${kg} = ${p * kg}.` },
      { label: 'Postaw przecinek', text: `Po przecinku stoją 2 cyfry, bo 1 + 1 = 2. Wychodzi ${withoutZeros(raw)}.` },
    ],
    hint: `${weight} kg to ${kg > 10 ? 'więcej' : 'mniej'} niż 1 kg, więc zapłata też jest ${kg > 10 ? 'większa' : 'mniejsza'} niż ${price} zł. Tak sprawdzisz, czy przecinek stoi w dobrym miejscu.`,
  };
}

function portionsTask(seed: number, random: RandomSource): InputTask {
  const { piece, count } = drawUntil(() => ({ piece: pick(random, [15, 25, 35, 40, 45, 60, 75, 80, 120, 125, 150]), count: random.int(4, 20) }),
    (v) => (v.piece * v.count) % 100 !== 0 && v.piece * v.count > 100 && v.piece * v.count <= 1500, { piece: 75, count: 6 });
  const size = normalizeDecimal({ units: piece, places: 2 }), length = normalizeDecimal({ units: piece * count, places: 2 });
  const factor = 10 ** size.places, [L, S] = [decimalText(length), decimalText(size)];
  const moved = decimalText(normalizeDecimal({ units: length.units * factor, places: length.places }));
  const [prompt, label] = pick<[string, string]>(random, [
    [`Sznurek ma ${L} m. Tniesz go na kawałki po ${S} m. Ile kawałków wyjdzie?`, 'Kawałków'],
    [`Masz ${L} litra wody. Do każdej butelki wlewasz ${S} litra. Ile butelek napełnisz?`, 'Butelek'],
    [`Masz ${L} kg mąki. Na jeden chleb potrzeba ${S} kg. Na ile chlebów wystarczy?`, 'Chlebów'],
  ]);
  return {
    type: 'ulamki-l10-3', seed, prompt,
    fields: [{ kind: 'num', label, answer: count, step: 2 }],
    steps: [
      { label: 'Zapisz działanie', text: `Pytanie brzmi: ile razy ${S} mieści się w ${L}? To dzielenie: ${L} : ${S}.` },
      { label: 'Usuń przecinek z drugiej liczby', text: `Obie liczby mnożysz przez ${factor}, czyli ${L} : ${S} = ${moved} : ${size.units}.` },
      { label: 'Podziel', text: `${moved} : ${size.units} = ${count}. Sprawdź: ${count} · ${S} = ${L}.` },
    ],
    hint: `Przez ${factor} mnożysz obie liczby: ${L} i ${S}. Gdy pomnożysz tylko jedną, wynik będzie zły.`,
  };
}

/** Poziom 3: zadania z treścią (zakupy z resztą, cena za kilogram, dzielenie na porcje). */
export function generateLesson10Level3(seed: number): InputTask {
  const random = createRandom(seed);
  return pick(random, [shoppingTask, weightTask, portionsTask])(seed, random);
}

/** „Sprawdź się” na końcu lekcji 10. */
export const lesson10Check: InputTask = {
  type: 'ulamki-l10-sprawdz', seed: 0,
  prompt: 'Oblicz trzy działania: 2,5 + 0,75 oraz 0,4 · 0,6 oraz 3,6 : 0,9',
  fields: [
    { kind: 'dec', label: 'Dodawanie', answer: '3,25', step: 0 },
    { kind: 'dec', label: 'Mnożenie', answer: '0,24', step: 1 },
    { kind: 'dec', label: 'Dzielenie', answer: '4', step: 2 },
  ],
  steps: [
    { label: 'Dodaj', text: '2,50 + 0,75 = 3,25.' },
    { label: 'Pomnóż', text: '4 · 6 = 24. Po przecinku stoją 2 cyfry, bo 1 + 1 = 2. Wychodzi 0,24.' },
    { label: 'Podziel', text: 'Obie liczby mnożysz przez 10, czyli 3,6 : 0,9 = 36 : 9 = 4.' },
  ],
  hint: '0,4 · 0,6 to 0,24, a nie 2,4. Obie liczby są mniejsze od 1, więc wynik jest mniejszy od każdej z nich.',
};
