import type { Answer } from '../../lib/answers';
import { fraction, gcd, type Fraction } from '../../lib/fraction';
import type { Method, Step, Task } from '../index';

export function fractionLatex(value: Fraction): string {
  return `\\frac{${value.numerator}}{${value.denominator}}`;
}

export function mixedLatex(value: Fraction): string {
  const whole = Math.floor(value.numerator / value.denominator);
  const numerator = value.numerator % value.denominator;
  return numerator === 0 ? `${whole}` : `${whole}\\frac{${numerator}}{${value.denominator}}`;
}

export function answerFor(value: Fraction): Answer {
  const reduced = fraction(value.numerator, value.denominator);
  if (reduced.denominator === 1) return { kind: 'integer', value: reduced.numerator };
  if (reduced.numerator < reduced.denominator) {
    return { kind: 'fraction', num: reduced.numerator, den: reduced.denominator };
  }
  const whole = Math.floor(reduced.numerator / reduced.denominator);
  return { kind: 'mixed', whole, num: reduced.numerator % reduced.denominator, den: reduced.denominator };
}

export function fractionStep(label: string, text: string, latex: string): Step {
  return { label, text, latex };
}

export function simplifiedSteps(value: Fraction): Step[] {
  const divisor = gcd(value.numerator, value.denominator);
  const steps: Step[] = [];
  const reduced = fraction(value.numerator, value.denominator);
  if (divisor > 1) {
    steps.push(fractionStep(
      'Skróć ułamek, bo licznik i mianownik mają wspólny dzielnik.',
      `Podziel licznik i mianownik przez ${divisor}. Wartość ułamka się nie zmieni.`,
      fractionLatex(reduced),
    ));
  }
  return [...steps, ...mixedNumberSteps(reduced)];
}

export function mixedNumberSteps(value: Fraction): Step[] {
  if (value.numerator <= value.denominator || value.numerator % value.denominator === 0) return [];
  return [fractionStep(
    'Zamień ułamek niewłaściwy, bo wynik jest większy od całości.',
    `W ${value.numerator} mieści się ${Math.floor(value.numerator / value.denominator)} razy ${value.denominator}, a reszta to ${value.numerator % value.denominator}.`,
    mixedLatex(value),
  )];
}

export function task(
  type: string,
  seed: number,
  promptLatex: string,
  answer: Fraction,
  methods: Method[],
  hint?: string,
): Task {
  return {
    type,
    seed,
    promptText: 'Oblicz.',
    promptLatex,
    answer: answerFor(answer),
    methods,
    ...(hint ? { hint } : {}),
  };
}

export function properFraction(numerator: number, denominator: number): Fraction {
  return fraction(numerator, denominator);
}
