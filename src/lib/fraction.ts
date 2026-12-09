export interface Fraction {
  numerator: number;
  denominator: number;
}

export function gcd(first: number, second: number): number {
  let a = Math.abs(first);
  let b = Math.abs(second);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

export function lcm(first: number, second: number): number {
  if (first === 0 || second === 0) return 0;
  return Math.abs((first / gcd(first, second)) * second);
}

export function fraction(numerator: number, denominator: number): Fraction {
  if (!Number.isInteger(numerator) || !Number.isInteger(denominator)) {
    throw new Error('Licznik i mianownik muszą być liczbami całkowitymi.');
  }
  if (denominator === 0) throw new Error('Mianownik nie może być zerem.');
  const sign = denominator < 0 ? -1 : 1;
  const divisor = gcd(numerator, denominator);
  return { numerator: sign * numerator / divisor, denominator: sign * denominator / divisor };
}

export function addFractions(first: Fraction, second: Fraction): Fraction {
  return fraction(
    first.numerator * second.denominator + second.numerator * first.denominator,
    first.denominator * second.denominator,
  );
}

export function subtractFractions(first: Fraction, second: Fraction): Fraction {
  return fraction(
    first.numerator * second.denominator - second.numerator * first.denominator,
    first.denominator * second.denominator,
  );
}

export function multiplyFractions(first: Fraction, second: Fraction): Fraction {
  return fraction(first.numerator * second.numerator, first.denominator * second.denominator);
}

export function divideFractions(first: Fraction, second: Fraction): Fraction {
  if (second.numerator === 0) throw new Error('Nie można dzielić przez zero.');
  return fraction(first.numerator * second.denominator, first.denominator * second.numerator);
}

export function toImproperFraction(whole: number, numerator: number, denominator: number): Fraction {
  return fraction(whole * denominator + numerator, denominator);
}
