import { createRandom } from '../../lib/random';
import { fraction, gcd, multiplyFractions, toImproperFraction, type Fraction } from '../../lib/fraction';
import type { Method, Step } from '../index';
import {
  fractionLatex,
  fractionStep,
  mixedNumberSteps,
  properFraction,
  simplifiedSteps,
  task,
} from './shared';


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
  const left = leftMixed ? toImproperFraction(leftMixed.whole, leftMixed.fraction.numerator, leftMixed.fraction.denominator) : first;
  const right = rightMixed ? toImproperFraction(rightMixed.whole, rightMixed.fraction.numerator, rightMixed.fraction.denominator) : second;
  const divide = form === 1 || form === 3;
  const result = divide
    ? fraction(left.numerator * right.denominator, left.denominator * right.numerator)
    : multiplyFractions(left, right);
  if ((result.denominator > 36 || result.numerator > 200) && attempts < 100) return buildLevel3(seed, random, attempts + 1);
  return createTask(seed, form, first, second, leftMixed, rightMixed);
}

function drawProperFraction(random: ReturnType<typeof createRandom>): Fraction | null {
  for (let attempt = 0; attempt < 100; attempt++) {
    const denominator = random.int(2, 6);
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
  const methods: Method[] = [buildMethod(left, right, effectiveRight, divide, result, true, leftMixed, rightMixed, true, 'Sposób 1: sprawdź skracanie na krzyż')];
  const hint = divide
    ? `Dzielenie w zadaniu ${prompt} zamień na mnożenie przez odwrotność drugiego ułamka.`
    : form >= 2 ? `Przed mnożeniem w zadaniu ${prompt} zamień liczbę mieszaną na ułamek niewłaściwy.` : undefined;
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
  showCrossCheck = true,
  methodName = 'Sposób 1: sprawdź skracanie na krzyż',
): Method {
  const steps: Step[] = [];
  if (leftMixed || rightMixed) {
    const conversions = [
      ...(leftMixed ? [`${leftMixed.whole}·${leftMixed.fraction.denominator} + ${leftMixed.fraction.numerator} = ${left.numerator}`] : []),
      ...(rightMixed ? [`${rightMixed.whole}·${rightMixed.fraction.denominator} + ${rightMixed.fraction.numerator} = ${originalRight.numerator}`] : []),
    ];
    steps.push(fractionStep(
      'Zamień liczby mieszane na ułamki niewłaściwe.',
      conversions.join('. ') + '.',
      `${fractionLatex(left)} ${divide ? ':' : '\\cdot'} ${fractionLatex(originalRight)}`,
    ));
  }
  if (divide) {
    steps.push(fractionStep(
      'Odwróć drugi ułamek, bo dzielenie zamieniamy na mnożenie przez odwrotność.',
      `Drugi ułamek ${originalRight.numerator}/${originalRight.denominator} odwracasz: ${effectiveRight.numerator}/${effectiveRight.denominator}.`,
      `${fractionLatex(left)} \\cdot ${fractionLatex(effectiveRight)}`,
    ));
  }

  let productLeft = left;
  let productRight = effectiveRight;
  const firstDivisor = gcd(productLeft.numerator, productRight.denominator);
  const secondDivisor = gcd(productRight.numerator, productLeft.denominator);
  if (crossCancel) {
    productLeft = fraction(productLeft.numerator / firstDivisor, productLeft.denominator / secondDivisor);
    productRight = fraction(productRight.numerator / secondDivisor, productRight.denominator / firstDivisor);
    steps.push(fractionStep(
      'Sprawdź, czy da się skrócić na krzyż.',
      `${firstDivisor > 1 ? `Dzielisz ${left.numerator} i ${effectiveRight.denominator} przez ${firstDivisor}.` : `${left.numerator} i ${effectiveRight.denominator} nie mają wspólnego dzielnika.`} ${secondDivisor > 1 ? `Dzielisz ${effectiveRight.numerator} i ${left.denominator} przez ${secondDivisor}.` : `${effectiveRight.numerator} i ${left.denominator} nie mają wspólnego dzielnika.`}`,
      `${fractionLatex(left)} \\cdot ${fractionLatex(effectiveRight)}`,
    ));
  } else if (showCrossCheck) {
    steps.push(fractionStep(
      'Sprawdź, czy da się skrócić na krzyż.',
      `${left.numerator} i ${effectiveRight.denominator} nie mają wspólnego dzielnika. ${effectiveRight.numerator} i ${left.denominator} też nie. Tu nic nie skrócisz.`,
      `${fractionLatex(left)} \\cdot ${fractionLatex(effectiveRight)}`,
    ));
  }

  const rawResult = {
    numerator: productLeft.numerator * productRight.numerator,
    denominator: productLeft.denominator * productRight.denominator,
  };
  steps.push(fractionStep(
    'Pomnóż liczniki i mianowniki, bo tak mnożymy ułamki.',
    `${productLeft.numerator} · ${productRight.numerator} = ${rawResult.numerator}. ${productLeft.denominator} · ${productRight.denominator} = ${rawResult.denominator}.`,
    fractionLatex(rawResult),
  ));
  steps.push(...(crossCancel ? mixedNumberSteps(result) : simplifiedSteps(rawResult)));
  if (crossCancel && result.denominator === 1) {
    const fullNumerator = left.numerator * effectiveRight.numerator;
    const fullDenominator = left.denominator * effectiveRight.denominator;
    steps.push(fractionStep(
      'Zapisz wynik całkowity.',
      `${fullNumerator}/${fullDenominator} = ${result.numerator}.`,
      `${result.numerator}`,
    ));
  }
  return {
    name: `${methodName}${divide ? ' i użyj odwrotności' : ''}`,
    steps,
  };
}

function fallback(seed: number) {
  return createTask(seed, 0, fraction(2, 3), fraction(9, 10));
}
