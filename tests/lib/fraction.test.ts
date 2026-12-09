import { describe, expect, it } from 'vitest';
import {
  addFractions,
  divideFractions,
  fraction,
  gcd,
  lcm,
  multiplyFractions,
  subtractFractions,
  toImproperFraction,
} from '../../src/lib/fraction';

describe('arytmetyka ułamków całkowitych', () => {
  it('skraca ułamki i przenosi znak do licznika', () => {
    expect(fraction(6, 8)).toEqual({ numerator: 3, denominator: 4 });
    expect(fraction(3, -9)).toEqual({ numerator: -1, denominator: 3 });
  });

  it('dodaje i odejmuje bez użycia liczb zmiennoprzecinkowych', () => {
    expect(addFractions(fraction(1, 4), fraction(1, 6))).toEqual({ numerator: 5, denominator: 12 });
    expect(subtractFractions(fraction(3, 4), fraction(1, 6))).toEqual({ numerator: 7, denominator: 12 });
  });

  it('mnoży i dzieli ułamki', () => {
    expect(multiplyFractions(fraction(2, 3), fraction(9, 10))).toEqual({ numerator: 3, denominator: 5 });
    expect(divideFractions(fraction(2, 3), fraction(4, 5))).toEqual({ numerator: 5, denominator: 6 });
  });

  it('oblicza NWD, NWW i zamienia liczbę mieszaną', () => {
    expect(gcd(18, 24)).toBe(6);
    expect(lcm(4, 6)).toBe(12);
    expect(toImproperFraction(2, 1, 3)).toEqual({ numerator: 7, denominator: 3 });
  });

  it('odrzuca niedozwolone mianowniki i dzielenie przez zero', () => {
    expect(() => fraction(1, 0)).toThrow();
    expect(() => divideFractions(fraction(1, 2), fraction(0, 3))).toThrow();
  });
});
