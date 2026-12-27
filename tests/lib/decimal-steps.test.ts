import { describe, expect, it } from 'vitest';
import { decimalWords, readingSteps, readTyped, shiftSteps } from '../../src/lib/decimal-steps';

describe('czytanie ułamków dziesiętnych', () => {
  it.each([
    ['0,7', 'siedem dziesiątych'], ['0,1', 'jedna dziesiąta'], ['0,25', 'dwadzieścia pięć setnych'], ['0,03', 'trzy setne'], ['0,12', 'dwanaście setnych'], ['0,22', 'dwadzieścia dwie setne'],
    ['0,21', 'dwadzieścia jeden setnych'], ['0,125', 'sto dwadzieścia pięć tysięcznych'], ['0,101', 'sto jeden tysięcznych'], ['0,102', 'sto dwie tysięczne'], ['0,113', 'sto trzynaście tysięcznych'], ['0,200', 'dwieście tysięcznych'],
    ['2,4', 'dwa i cztery dziesiąte'], ['1,02', 'jeden i dwie setne'], ['22,5', 'dwadzieścia dwa i pięć dziesiątych'], ['101,001', 'sto jeden i jedna tysięczna'], ['0,50', 'pięćdziesiąt setnych'],
  ])('%s: %s', (text, words) => {
    const value = readTyped(text)!;
    expect(decimalWords(value)).toBe(words);
    expect(readingSteps(value).at(-1)!.text).toBe(`${text} czytasz: ${words}.`);
  });

  it('każda liczba od 0,001 do 2,999 ma kroki bez braków', () => {
    for (let units = 1; units < 3000; units++) if (units % 1000 !== 0) expect(JSON.stringify(readingSteps({ units, places: 3 }))).not.toMatch(/undefined|NaN|null| {2}/);
  });

  it('niepoprawny zapis nie przechodzi', () => {
    for (const bad of ['', ',5', '0', '0,0', 'abc', '1,2345', '1234', '-1', '1,']) expect(readTyped(bad), bad).toBeNull();
    expect(readTyped(' 3.5 ')).toEqual({ units: 35, places: 1 });
  });
});

describe('razy i przez 10, 100, 1000', () => {
  const last = (text: string, zeros: number, times: boolean) => shiftSteps(readTyped(text)!, zeros, times).at(-1)!;
  it.each([
    ['3,5', 2, false, '0,035'], ['4,2', 2, true, '420'], ['0,45', 2, true, '45'], ['0,045', 1, true, '0,45'], ['20', 1, false, '2'], ['7', 1, false, '0,7'], ['7', 3, true, '7000'],
    ['123,4', 1, false, '12,34'], ['0,5', 3, false, '0,0005'], ['1,250', 1, true, '12,5'],
  ] as const)('%s, zer %i, razy: %s → %s', (text, zeros, times, result) => {
    expect(last(text, zeros, times).line).toContain(`[k1|${result}]`);
    expect(last(text, zeros, times).text).toContain(`Wychodzi ${result}.`);
  });

  it('dopisanych zer jest dokładnie tyle, ile trzeba', () => {
    for (const text of ['3,5', '12,34', '7', '120', '0,008', '45,6']) for (const zeros of [1, 2, 3]) for (const times of [true, false]) {
      const step = shiftSteps(readTyped(text)!, zeros, times).find(({ label }) => label === 'Dopisz zera');
      const digits = (step?.line ?? text).replace(/\[k3\|(0+)\]/, '$1').split(','), side = times ? (digits[1] ?? '').length : digits[0]!.length - 1;
      if (step) expect(side, `${text} ${zeros} ${times}`).toBe(zeros);
      else expect(side, `${text} ${zeros} ${times}`).toBeGreaterThanOrEqual(zeros);
    }
  });
});
