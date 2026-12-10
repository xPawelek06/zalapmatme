import { createRandom } from '../../lib/random';
import { fraction } from '../../lib/fraction';
import type { Method, Step } from '../index';
import { fractionLatex, fractionStep, simplifiedSteps, task } from './shared';

function makeHint(first: number, second: number, denominator: number, subtract: boolean): string {
  const sign = subtract ? '−' : '+';
  return `Mianowników nie ${subtract ? 'odejmuj' : 'dodawaj'}. W zadaniu ${first}/${denominator} ${sign} ${second}/${denominator} mianownik ${denominator} zostaje bez zmian.`;
}

export function generateLevel1(seed: number) {
  const random = createRandom(seed);
  return buildLevel1(seed, random, random.int(0, 1) === 1);
}

function buildLevel1(seed: number, random: ReturnType<typeof createRandom>, subtract: boolean, attempts = 0) {
  const denominator = random.int(2, 12);
  const firstNumerator = random.int(1, denominator - 1);
  const secondNumerator = random.int(1, denominator - 1);
  const numerator = subtract ? firstNumerator - secondNumerator : firstNumerator + secondNumerator;
  if (subtract && numerator <= 0) {
    if (attempts >= 99) return fallback(seed);
    return buildLevel1(seed, random, subtract, attempts + 1);
  }

  const left = { numerator: firstNumerator, denominator };
  const right = { numerator: secondNumerator, denominator };
  const rawResult = { numerator, denominator };
  const sign = subtract ? '−' : '+';
  const hint = makeHint(firstNumerator, secondNumerator, denominator, subtract);
  const operationLabel = subtract
    ? 'Odejmij liczniki, bo oba ułamki mają ten sam mianownik.'
    : 'Dodaj liczniki, bo oba ułamki mają ten sam mianownik.';
  const steps: Step[] = [fractionStep(
    operationLabel,
    `Policz ${firstNumerator} ${sign} ${secondNumerator} = ${numerator}. Mianownik ${denominator} zostaje bez zmian.`,
    fractionLatex(rawResult),
  ), ...simplifiedSteps(rawResult)];
  const method: Method = { name: 'Sposób 1: ten sam mianownik', steps };
  return task('ulamki-1', seed, `${fractionLatex(left)} ${sign} ${fractionLatex(right)}`, rawResult, [method], hint);
}

function fallback(seed: number) {
  const result = fraction(3, 5);
  const steps: Step[] = [fractionStep(
    'Dodaj liczniki, bo oba ułamki mają ten sam mianownik.',
    'Policz 1 + 2 = 3. Mianownik 5 zostaje bez zmian.',
    fractionLatex(result),
  )];
  return task('ulamki-1', seed, '\\frac{1}{5} + \\frac{2}{5}', result, [{ name: 'Sposób 1: ten sam mianownik', steps }], makeHint(1, 2, 5, false));
}
