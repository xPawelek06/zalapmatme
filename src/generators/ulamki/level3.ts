import { createRandom } from '../../lib/random';
import { fraction, gcd, multiplyFractions, toImproperFraction, type Fraction } from '../../lib/fraction';
import type { Method, Step } from '../index';
import {
  fractionLatex,
  fractionStep,
  mixedLatex,
  mixedNumberSteps,
  properFraction,
  simplifiedSteps,
  task,
} from './shared';

const mixedHint = 'Liczbę mieszaną zamień na ułamek niewłaściwy, zanim zaczniesz mnożyć.';
const divisionHint = 'Dzielenie przez ułamek zamień na mnożenie przez jego odwrotność.';

interface MixedPart {
  whole: number;
  fraction: Fraction;
}

export function generateLevel3(seed: number) {
  return buildLevel3(seed, createRandom(seed));
}

function buildLevel3(seed: number, random: ReturnType<typeof createRandom>, attempts = 0) {
  const form = random.int(0, 3);
  const first = drawProperFraction(random);
  const second = drawProperFraction(random);
  if (!first || !second) {
    if (attempts >= 99) return fallback(seed);
    return buildLevel3(seed, random, attempts + 1);
  }
  const leftMixed = form >= 2 ? drawWhole(random, first) : undefined;
  const rightMixed = form === 3 ? drawWhole(random, second) : undefined;
  return createTask(seed, form, first, second, leftMixed, rightMixed);
}

function drawProperFraction(random: ReturnType<typeof createRandom>): Fraction | null {
  for (let attempt = 0; attempt < 100; attempt++) {
    const denominator = random.int(2, 10);
    const numerator = random.int(1, denominator - 1);
    if (gcd(numerator, denominator) === 1) return properFraction(numerator, denominator);
  }
  return null;
}

function drawWhole(random: ReturnType<typeof createRandom>, value: Fraction): MixedPart {
  return { whole: random.int(1, 3), fraction: value };
}

function createTask(
  seed: number,
  form: number,
  first: Fraction,
  second: Fraction,
  leftMixed?: MixedPart,
  rightMixed?: MixedPart,
) {
  const divide = form === 1 || form === 3;
  const left = leftMixed
    ? toImproperFraction(leftMixed.whole, leftMixed.fraction.numerator, leftMixed.fraction.denominator)
    : first;
  const right = rightMixed
    ? toImproperFraction(rightMixed.whole, rightMixed.fraction.numerator, rightMixed.fraction.denominator)
    : second;
  const effectiveRight = divide ? fraction(right.denominator, right.numerator) : right;
  const result = divide ? fraction(left.numerator * right.denominator, left.denominator * right.numerator) : multiplyFractions(left, right);
  const promptLeft = leftMixed
    ? `${leftMixed.whole}${fractionLatex(leftMixed.fraction)}`
    : fractionLatex(first);
  const promptRight = rightMixed
    ? `${rightMixed.whole}${fractionLatex(rightMixed.fraction)}`
    : fractionLatex(second);
  const operator = divide ? ':' : '\\cdot';
  const prompt = `${promptLeft} ${operator} ${promptRight}`;
  const methods: Method[] = [buildMethod(left, right, effectiveRight, divide, result, false, leftMixed, rightMixed)];
  const canCancelAcross = gcd(left.numerator, effectiveRight.denominator) > 1
    || gcd(effectiveRight.numerator, left.denominator) > 1;
  if (canCancelAcross) {
    methods.push(buildMethod(left, right, effectiveRight, divide, result, true, leftMixed, rightMixed));
  }
  const hint = divide && form === 3
    ? `${divisionHint} ${mixedHint}`
    : divide ? divisionHint : form >= 2 ? mixedHint : undefined;
  return task('ulamki-3', seed, prompt, result, methods, hint);
}

function buildMethod(
  left: Fraction,
  originalRight: Fraction,
  effectiveRight: Fraction,
  divide: boolean,
  result: Fraction,
  crossCancel: boolean,
  leftMixed?: MixedPart,
  rightMixed?: MixedPart,
): Method {
  const steps: Step[] = [];
  if (leftMixed) {
    steps.push(fractionStep(
      'Zamień liczbę mieszaną, bo działania wykonujemy na ułamkach niewłaściwych.',
      `Pomnóż całość przez ${left.denominator} i dodaj licznik ułamka.`,
      `${fractionLatex(left)} ${divide ? ':' : '\\cdot'} ${rightMixed ? mixedLatex(originalRight) : fractionLatex(originalRight)}`,
    ));
  }
  if (rightMixed) {
    steps.push(fractionStep(
      'Zamień liczbę mieszaną, bo działania wykonujemy na ułamkach niewłaściwych.',
      `Pomnóż całość przez ${rightMixed.fraction.denominator} i dodaj licznik ułamka.`,
      `${fractionLatex(left)} : ${fractionLatex(originalRight)}`,
    ));
  }
  if (divide) {
    steps.push(fractionStep(
      'Odwróć drugi ułamek, bo dzielenie zamieniamy na mnożenie przez odwrotność.',
      'Zamień miejscami licznik i mianownik drugiego ułamka.',
      `${fractionLatex(left)} \\cdot ${fractionLatex(effectiveRight)}`,
    ));
  }

  let productLeft = left;
  let productRight = effectiveRight;
  if (crossCancel) {
    const firstDivisor = gcd(productLeft.numerator, productRight.denominator);
    const secondDivisor = gcd(productRight.numerator, productLeft.denominator);
    productLeft = fraction(productLeft.numerator / firstDivisor, productLeft.denominator / secondDivisor);
    productRight = fraction(productRight.numerator / secondDivisor, productRight.denominator / firstDivisor);
    steps.push(fractionStep(
      'Skróć na krzyż, bo licznik i mianownik mają wspólny dzielnik.',
      'Podziel licznik jednego ułamka i mianownik drugiego przez tę samą liczbę.',
      `${fractionLatex(productLeft)} \\cdot ${fractionLatex(productRight)}`,
    ));
  }

  const rawResult = {
    numerator: productLeft.numerator * productRight.numerator,
    denominator: productLeft.denominator * productRight.denominator,
  };
  steps.push(fractionStep(
    'Pomnóż liczniki i mianowniki, bo tak mnożymy ułamki.',
    'Pomnóż liczniki przez siebie i mianowniki przez siebie.',
    fractionLatex(rawResult),
  ));
  steps.push(...(crossCancel ? mixedNumberSteps(result) : simplifiedSteps(rawResult)));
  return {
    name: crossCancel
      ? divide ? 'Sposób 2: odwrotność i skracanie na krzyż' : 'Sposób 2: skracanie na krzyż'
      : divide ? 'Sposób 1: odwrotność i mnożenie' : 'Sposób 1: mnożenie liczników i mianowników',
    steps,
  };
}

function fallback(seed: number) {
  return createTask(seed, 0, fraction(2, 3), fraction(9, 10));
}
