// Lekcja 6 działu „Potęgi i pierwiastki”: notacja wykładnicza a · 10^k, a od 1 do 10 (bez 10).
import { decimalText, normalizeDecimal } from '../../lib/decimal';
import { createRandom, type RandomSource } from '../../lib/random';
import type { InputField, InputTask } from '../input-task';
import { big, drawUntil, makeTask, type Pair, pick, placesWord } from './shared';

const PROMPT = 'Zapisz w notacji wykładniczej:';
const RULE = 'Pierwsza liczba ma być równa co najmniej 1 i mniejsza od 10.';
const signed = (n: number) => (n < 0 ? `−${-n}` : String(n));
const sci = (first: string, exponent: number) => `${first} · 10^${signed(exponent)}`;
const sciField = (first: string, exponent: number, step: number, label = 'Wynik'): InputField => ({ kind: 'sci', label, answer: [first, exponent], step });

/** Cyfry znaczące pierwszej liczby: 4,5 to { units: 45, places: 1 }. */
function firstNumber(random: RandomSource): { units: number; places: number; text: string } {
  const places = pick(random, [0, 1, 1, 2]);
  const units = drawUntil(() => random.int(10 ** places, 10 ** (places + 1) - 1), (value) => places === 0 ? value > 1 : value % 10 !== 0, 45);
  return { units, places, text: decimalText({ units, places }) };
}

/** Poziom 1: duże liczby, w obie strony. */
export function level1(seed: number): InputTask {
  const type = 'potegi-l6-1', random = createRandom(seed), { units, places, text } = firstNumber(random), k = random.int(3, 8);
  const value = units * 10 ** (k - places), zeros = k - places;
  if (random.int(0, 1) === 0) return makeTask(type, seed, `${PROMPT} ${big(value)}.`, [sciField(text, k, 1)], [
    ['Wybierz pierwszą liczbę', `${RULE} Z cyfr liczby ${big(value)} powstaje ${text}.`],
    ['Policz wykładnik', `Z ${text} do ${big(value)} przecinek przesuwasz o ${placesWord(k)} w prawo, więc wykładnik to ${k}.`],
    ['Zapisz wynik', `${big(value)} = ${sci(text, k)}.`],
  ], places > 0 ? `Nie liczysz samych zer. Zer na końcu jest ${zeros}, ale przecinek przesuwasz o ${placesWord(k)}.`
    : `Zapis ${sci(`${units}0`, k - 1)} ma tę samą wartość, ale to nie notacja wykładnicza, bo ${units}0 nie jest mniejsze od 10.`);
  return makeTask(type, seed, `Zapisz bez potęgi: ${sci(text, k)}.`, [{ kind: 'dec', label: 'Liczba', answer: String(value), step: 1 }], [
    ['Przeczytaj wykładnik', `Wykładnik ${k} znaczy, że mnożysz przez 10^${k} = ${big(10 ** k)}.`],
    ['Przesuń przecinek', `Przesuwasz przecinek o ${placesWord(k)} w prawo, więc ${sci(text, k)} = ${big(value)}.`],
  ], places > 0 ? `Nie dopisujesz ${k} zer na końcu. Najpierw przecinek mija cyfry po przecinku, a dopiero potem dopisujesz zera, razem ${zeros}.`
    : `Wykładnik to nie mnożnik. ${units} · ${k} = ${units * k}, a tu mnożysz przez ${big(10 ** k)}.`);
}

/** Poziom 2: liczby mniejsze od 1, w obie strony. */
export function level2(seed: number): InputTask {
  const type = 'potegi-l6-2', random = createRandom(seed), { units, places, text } = firstNumber(random), k = random.int(2, 6);
  const small = decimalText({ units, places: places + k }), power = decimalText({ units: 1, places: k });
  if (random.int(0, 1) === 0) return makeTask(type, seed, `${PROMPT} ${small}.`, [sciField(text, -k, 1)], [
    ['Wybierz pierwszą liczbę', `${RULE} Z cyfr liczby ${small} powstaje ${text}.`],
    ['Policz wykładnik', `Z ${text} do ${small} przecinek przesuwasz o ${placesWord(k)} w lewo, więc wykładnik to −${k}.`],
    ['Zapisz wynik', `${small} = ${sci(text, -k)}.`],
  ], `Liczba ${small} jest mniejsza od 1, więc wykładnik jest ujemny. Z wykładnikiem ${k} wyszłoby ${big(units * 10 ** (k - places))}.`);
  return makeTask(type, seed, `Zapisz bez potęgi: ${sci(text, -k)}.`, [{ kind: 'dec', label: 'Liczba', answer: small, step: 1 }], [
    ['Przeczytaj wykładnik', `Wykładnik −${k} znaczy, że mnożysz przez 10^−${k} = ${power}.`],
    ['Przesuń przecinek', `Przesuwasz przecinek o ${placesWord(k)} w lewo, więc ${sci(text, -k)} = ${small}.`],
  ], `Minus w wykładniku nie robi liczby ujemnej. Wynik ${small} jest dodatni, tylko mały.`);
}

/** Dzielenia, w których wychodzi jedna cyfra po przecinku: [dzielna, dzielnik, wynik · 10]. */
const QUOTIENTS: [number, number, number][] = [[2, 5, 4], [3, 5, 6], [4, 5, 8], [2, 4, 5], [3, 6, 5], [4, 8, 5]];

/** Poziom 3: poprawianie zapisu, mnożenie i dzielenie, zadania z treścią. */
export function level3(seed: number): InputTask {
  const type = 'potegi-l6-3', random = createRandom(seed), form = random.int(0, 3);
  if (form === 0) {
    const small = random.int(0, 1) === 0, places = small ? 0 : pick(random, [1, 2]), k = random.int(4, 9);
    const units = drawUntil(() => small ? random.int(2, 9) : random.int(11, 999), (value) => value % 10 !== 0 && (small || String(value).length === places + 1), small ? 5 : places === 1 ? 36 : 125);
    const given = small ? `0,${units}` : String(units), text = decimalText({ units, places }), shift = small ? -1 : places, result = k + shift;
    return makeTask(type, seed, `${PROMPT} ${given} · 10^${k}.`, [sciField(text, result, 1)], [
      ['Popraw pierwszą liczbę', `${given} = ${sci(text, shift)}, bo przecinek przesuwasz o ${placesWord(Math.abs(shift))}.`],
      ['Dodaj wykładniki', `${small ? `−1 + ${k}` : `${shift} + ${k}`} = ${result}, więc ${given} · 10^${k} = ${sci(text, result)}.`],
    ], small ? `Pierwsza liczba zrobiła się większa (${text} zamiast ${given}), więc wykładnik maleje, żeby wartość się nie zmieniła.`
      : `Pierwsza liczba zrobiła się mniejsza (${text} zamiast ${given}), więc wykładnik rośnie, żeby wartość się nie zmieniła.`);
  }
  if (form === 1) {
    const [a, b] = drawUntil<Pair>(() => [random.int(2, 9), random.int(2, 9)], ([x, y]) => x * y > 10, [4, 3]), m = random.int(2, 7), n = random.int(2, 7);
    const ab = a * b, text = decimalText(normalizeDecimal({ units: ab, places: 1 }));
    return makeTask(type, seed, `Oblicz: (${a} · 10^${m}) · (${b} · 10^${n}). Wynik zapisz w notacji wykładniczej.`, [sciField(text, m + n + 1, 1)], [
      ['Pomnóż liczby i potęgi osobno', `${a} · ${b} = ${ab} i 10^${m} · 10^${n} = 10^${m + n}, czyli razem ${ab} · 10^${m + n}.`],
      ['Popraw zapis', `${ab} = ${text} · 10^1, więc ${ab} · 10^${m + n} = ${sci(text, m + n + 1)}.`],
    ], `Zapis ${ab} · 10^${m + n} ma dobrą wartość, ale ${ab} nie jest mniejsze od 10. Zostaje jeszcze jeden krok.`);
  }
  if (form === 2) {
    const [a, b, tenths] = pick(random, QUOTIENTS), n = random.int(2, 5), m = n + random.int(3, 6);
    return makeTask(type, seed, `Oblicz: (${a} · 10^${m}) : (${b} · 10^${n}). Wynik zapisz w notacji wykładniczej.`, [sciField(String(tenths), m - n - 1, 1)], [
      ['Podziel liczby i potęgi osobno', `${a} : ${b} = 0,${tenths} i 10^${m} : 10^${n} = 10^${m - n}, czyli razem 0,${tenths} · 10^${m - n}.`],
      ['Popraw zapis', `0,${tenths} = ${tenths} · 10^−1, więc 0,${tenths} · 10^${m - n} = ${sci(String(tenths), m - n - 1)}.`],
    ], `Zapis 0,${tenths} · 10^${m - n} ma dobrą wartość, ale 0,${tenths} jest mniejsze od 1. Zostaje jeszcze jeden krok.`);
  }
  if (random.int(0, 1) === 0) {
    const [seconds, digit, zeros] = pick(random, [[40, 4, 1], [50, 5, 1], [60, 6, 1], [400, 4, 2], [500, 5, 2], [800, 8, 2]] as [number, number, number][]);
    const text = decimalText(normalizeDecimal({ units: 3 * digit, places: 1 }));
    return makeTask(type, seed, `Światło pokonuje w próżni około 3 · 10^5 km w ciągu sekundy. Ile kilometrów pokona w ciągu ${seconds} sekund? Wynik zapisz w notacji wykładniczej.`, [sciField(text, 6 + zeros, 1, 'Droga (km)')], [
      ['Pomnóż przez liczbę sekund', `${seconds} = ${digit} · 10^${zeros}, więc 3 · 10^5 · ${digit} · 10^${zeros} = ${3 * digit} · 10^${5 + zeros}.`],
      ['Popraw zapis', `${3 * digit} = ${text} · 10^1, więc ${3 * digit} · 10^${5 + zeros} = ${sci(text, 6 + zeros)}.`],
    ], `Wynik ${3 * digit} · 10^${5 + zeros} ma dobrą wartość, ale ${3 * digit} nie jest mniejsze od 10. Zostaje jeszcze jeden krok.`);
  }
  const [sheets, digit] = pick<Pair>(random, [[200, 2], [300, 3], [400, 4], [500, 5]]);
  return makeTask(type, seed, `Kartka papieru ma grubość 1,1 · 10^−4 m. Ile metrów ma stos ${sheets} takich kartek? Wynik zapisz w notacji wykładniczej.`, [sciField(decimalText({ units: 11 * digit, places: 1 }), -2, 1, 'Wysokość (m)')], [
    ['Zapisz liczbę kartek', `${sheets} = ${digit} · 10^2.`],
    ['Pomnóż liczby i potęgi osobno', `1,1 · ${digit} = ${decimalText({ units: 11 * digit, places: 1 })} i 10^−4 · 10^2 = 10^−2, bo −4 + 2 = −2. Wychodzi ${sci(decimalText({ units: 11 * digit, places: 1 }), -2)}.`],
  ], `Wykładniki dodajesz razem ze znakami. −4 + 2 = −2, a nie −6.`);
}

export const check: InputTask = makeTask('potegi-l6-sprawdz', 0, 'Zapisz w notacji wykładniczej 72\u00A0000 oraz 0,0072.', [
  sciField('7,2', 4, 0, 'Pierwsza liczba'), sciField('7,2', -3, 1, 'Druga liczba'),
], [
  ['Zapisz dużą liczbę', 'Z 7,2 do 72\u00A0000 przecinek przesuwasz o 4 miejsca w prawo, więc 72\u00A0000 = 7,2 · 10^4.'],
  ['Zapisz małą liczbę', 'Z 7,2 do 0,0072 przecinek przesuwasz o 3 miejsca w lewo, więc 0,0072 = 7,2 · 10^−3.'],
], 'Pierwsza liczba jest ta sama, 7,2. O tym, czy wynik jest duży, czy mały, decyduje wykładnik.');
