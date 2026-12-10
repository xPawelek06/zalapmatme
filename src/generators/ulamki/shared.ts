import type { Answer } from '../../lib/answers';
import { fraction, gcd, type Fraction } from '../../lib/fraction';
import type { Method, Step, Task } from '../index';

export function fractionLatex(value: Fraction): string {
  return value.denominator === 1 ? `${value.numerator}` : `\\frac{${value.numerator}}{${value.denominator}}`;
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
  return { label, text, latex, illustration: expressionIllustration(latex) };
}

function expressionIllustration(latex: string) {
  return { kind: 'expression' as const, latex, numbers: latex.match(/\d+/g)?.map(Number) ?? [] };
}

export function simplifiedSteps(value: Fraction): Step[] {
  const divisor = gcd(value.numerator, value.denominator);
  const steps: Step[] = [];
  const reduced = fraction(value.numerator, value.denominator);
  if (divisor > 1) {
    steps.push(fractionStep(
      'Skróć ułamek, bo licznik i mianownik mają wspólny dzielnik.',
      reduced.denominator === 1
        ? `Podziel ${value.numerator} i ${value.denominator} przez ${divisor}: ${value.numerator}/${value.denominator} = ${reduced.numerator}.`
        : `Podziel licznik ${value.numerator} i mianownik ${value.denominator} przez ${divisor}. Wartość ułamka się nie zmieni.`,
      reduced.denominator === 1 ? `${reduced.numerator}` : fractionLatex(reduced),
    ));
  }
  return [...steps, ...mixedNumberSteps(reduced)];
}

export function mixedNumberSteps(value: Fraction): Step[] {
  if (value.numerator <= value.denominator || value.numerator % value.denominator === 0) return [];
  return [fractionStep(
    'Zamień ułamek niewłaściwy, bo wynik jest większy od całości.',
    `${Math.floor(value.numerator / value.denominator)}·${value.denominator} + ${value.numerator % value.denominator} = ${value.numerator}.`,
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
