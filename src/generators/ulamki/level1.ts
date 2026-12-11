import { createRandom } from '../../lib/random';
import { fraction, gcd, multiplyFractions } from '../../lib/fraction';
import type { Method, Step } from '../index';
import { fractionLatex, fractionStep, simplifiedSteps, task } from './shared';

function makeHint(first: number, second: number, denominator: number, subtract: boolean): string {
  const sign = subtract ? '−' : '+';
  return `Mianowników nie ${subtract ? 'odejmuj' : 'dodawaj'}. W zadaniu ${first}/${denominator} ${sign} ${second}/${denominator} mianownik ${denominator} zostaje bez zmian.`;
}

export function generateLevel1(seed: number) {
  const random = createRandom(seed);
  const form = random.int(0, 2);
  return form === 2 ? buildMultiplication(seed, random) : buildLevel1(seed, random, form === 1);
}

function buildMultiplication(seed: number, random: ReturnType<typeof createRandom>) {
  let first = fraction(1, 2), second = fraction(1, 2);
  for (let attempt = 0; attempt < 100; attempt++) {
    const firstDenominator = random.int(2, 6), secondDenominator = random.int(2, 6);
    const candidateFirst = fraction(random.int(1, Math.min(5, firstDenominator - 1)), firstDenominator);
    const candidateSecond = fraction(random.int(1, Math.min(5, secondDenominator - 1)), secondDenominator);
    if (gcd(candidateFirst.numerator, candidateFirst.denominator) === 1 && gcd(candidateSecond.numerator, candidateSecond.denominator) === 1) {
      first = candidateFirst;
      second = candidateSecond;
      break;
    }
  }
  const firstCross = gcd(first.numerator, second.denominator);
  const secondCross = gcd(second.numerator, first.denominator);
  const hasCross = firstCross > 1 || secondCross > 1;
  const reducedFirst = fraction(first.numerator / firstCross, first.denominator / secondCross);
  const reducedSecond = fraction(second.numerator / secondCross, second.denominator / firstCross);
  const raw = multiplyFractions(first, second);
  const samePairs = !hasCross && first.numerator === second.numerator && first.denominator === second.denominator;
  const crossText = samePairs ? `${first.numerator} i ${first.denominator} nie mają wspólnego dzielnika, a na krzyż obie pary są takie same. Tu nic nie skrócisz.` : `${firstCross > 1 ? `Dzielisz ${first.numerator} i ${second.denominator} przez ${firstCross}.` : `${first.numerator} i ${second.denominator} nie mają wspólnego dzielnika.`} ${secondCross > 1 ? `Dzielisz ${second.numerator} i ${first.denominator} przez ${secondCross}.` : `${second.numerator} i ${first.denominator} nie mają wspólnego dzielnika.`}${hasCross ? '' : ' Tu nic nie skrócisz.'}`;
  const crossStep = fractionStep('Sprawdź, czy da się skrócić na krzyż.', crossText, `${fractionLatex(first)} \\cdot ${fractionLatex(second)}`);
  const product = fraction(reducedFirst.numerator * reducedSecond.numerator, reducedFirst.denominator * reducedSecond.denominator);
  const productText = `${reducedFirst.numerator} · ${reducedSecond.numerator} = ${product.numerator}. ${reducedFirst.denominator} · ${reducedSecond.denominator} = ${product.denominator}.`;
  const firstMethod = { name: 'Sposób 1: najpierw skróć na krzyż', steps: [crossStep, fractionStep('Pomnóż po skróceniu na krzyż.', productText, fractionLatex(product))] };
  const methods = [firstMethod];
  if (hasCross) {
    const productWithoutCross = { numerator: first.numerator * second.numerator, denominator: first.denominator * second.denominator };
    methods.push({ name: 'Sposób 2: najpierw pomnóż, potem skróć', steps: [
      fractionStep('Pomnóż liczniki i mianowniki.', `${first.numerator} · ${second.numerator} = ${productWithoutCross.numerator}. ${first.denominator} · ${second.denominator} = ${productWithoutCross.denominator}.`, fractionLatex(productWithoutCross)),
      ...simplifiedSteps(productWithoutCross),
    ] });
  }
  return task('ulamki-1', seed, `${fractionLatex(first)} \\cdot ${fractionLatex(second)}`, raw, methods, 'Przy mnożeniu nie szukasz wspólnego mianownika. Mnożysz licznik przez licznik i mianownik przez mianownik.');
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
