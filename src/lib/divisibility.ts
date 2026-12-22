// Cechy podzielności krok po kroku (lekcja „Skracanie ułamków”). Liczby od 10 do 9999.
import { play, type InputStep } from '../generators/input-task';

export const DIVISORS = [2, 3, 4, 5, 6, 9, 10, 25, 100];
export const EXAMPLE_NUMBERS: Record<number, number> = { 2: 36, 3: 48, 4: 316, 5: 45, 6: 42, 9: 63, 10: 120, 25: 175, 100: 1200 };
export const RULES: Record<number, string> = {
  2: 'jej ostatnia cyfra to 0, 2, 4, 6 albo 8',
  3: 'suma jej cyfr dzieli się przez 3',
  4: 'dwie ostatnie cyfry tworzą liczbę, która dzieli się przez 4',
  5: 'jej ostatnia cyfra to 0 albo 5',
  6: 'dzieli się i przez 2, i przez 3',
  9: 'suma jej cyfr dzieli się przez 9',
  10: 'jej ostatnia cyfra to 0',
  25: 'jej dwie ostatnie cyfry to 00, 25, 50 albo 75',
  100: 'jej dwie ostatnie cyfry to 00',
};
const ENDINGS: Record<number, string> = { 2: '0, 2, 4, 6 ani 8', 5: '0 ani 5', 10: '0', 25: '00, 25, 50 ani 75', 100: '00' };

type Step = [string, string, string];
const divided = (n: number, d: number) => (n % d === 0 ? `${n} : ${d} = ${n / d}, bez reszty` : `${n} : ${d} = ${Math.floor(n / d)} reszta ${n % d}`);

function byEnding(n: number, d: number, count: 1 | 2): Step[] {
  const text = String(n), end = text.slice(-count), fits = n % d === 0, one = count === 1;
  return [
    [one ? 'Znajdź ostatnią cyfrę' : 'Znajdź dwie ostatnie cyfry', one ? `Ostatnia cyfra liczby ${n} to ${end}.` : `Dwie ostatnie cyfry liczby ${n} to ${end}.`, `${text.slice(0, -count)}[k1|${end}]`],
    [`Porównaj z regułą dla ${d}`, `Liczba dzieli się przez ${d}, gdy ${RULES[d]}. ${fits ? `Końcówka ${end} pasuje.` : `Końcówka ${end} nie pasuje, bo to nie ${ENDINGS[d]}.`}`, `${text.slice(0, -count)}[k${fits ? 2 : 3}|${end}]`],
  ];
}

function bySum(n: number, d: number): Step[] {
  const digits = [...String(n)], sum = digits.reduce((total, digit) => total + Number(digit), 0);
  const line = digits.map((digit) => `[k1|${digit}]`).join(' + ');
  return [
    ['Dodaj wszystkie cyfry', `Cyfry liczby ${n} to ${digits.join(', ')}. Ich suma to ${sum}.`, `${line} = ${sum}`],
    [`Sprawdź, czy suma dzieli się przez ${d}`, `${sum < d ? `${sum} jest mniejsze od ${d}, więc nie dzieli się przez ${d} bez reszty` : divided(sum, d)}.`, sum < d ? `${sum} < [k3|${d}]` : `${sum} : [k3|${d}]`],
  ];
}

export function divisibilitySteps(n: number, d: number): InputStep[] {
  const fits = n % d === 0;
  let steps: Step[];
  if (d === 3 || d === 9) steps = bySum(n, d);
  else if (d === 6) steps = [...byEnding(n, 2, 1), ...bySum(n, 3)];
  else if (d === 4) {
    const text = String(n), end = Number(text.slice(-2));
    steps = [
      ['Znajdź dwie ostatnie cyfry', `Dwie ostatnie cyfry liczby ${n} to ${text.slice(-2)}. Tworzą liczbę ${end}.`, `${text.slice(0, -2)}[k1|${text.slice(-2)}]`],
      ['Sprawdź, czy ta liczba dzieli się przez 4', `${end !== 0 && end < 4 ? `${end} jest mniejsze od 4, więc nie dzieli się przez 4 bez reszty` : divided(end, 4)}.`, `[k1|${end}] : [k3|4]`],
    ];
  } else steps = byEnding(n, d, d === 25 || d === 100 ? 2 : 1);
  const why = d === 6 ? (fits ? 'Liczba dzieli się i przez 2, i przez 3. ' : `Liczba nie dzieli się ${n % 2 === 0 ? 'przez 3' : n % 3 === 0 ? 'przez 2' : 'ani przez 2, ani przez 3'}. `) : '';
  return play(...steps, ['Zapisz wniosek', `${why}Liczba ${n} ${fits ? '' : 'nie '}dzieli się przez ${d} bez reszty. Sprawdzenie: ${divided(n, d)}.`,
    fits ? `${n} : ${d} = [k2|${n / d}]` : `${n} : ${d} = ${Math.floor(n / d)} reszta [k3|${n % d}]`]);
}
