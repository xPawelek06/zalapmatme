import { createRandom } from '../../lib/random';
import { fraction, gcd, lcm, multiplyFractions, type Fraction } from '../../lib/fraction';
import type { Method, Step } from '../index';
import { fractionLatex, fractionStep, properFraction, simplifiedSteps, task } from './shared';
import type { StepVisual, VNode } from '../visual';

function makeHint(firstNumerator: number, firstDenominator: number, secondNumerator: number, secondDenominator: number, operation: string): string {
  return `Najpierw sprowadź ułamki do wspólnego mianownika. W zadaniu ${firstNumerator}/${firstDenominator} ${operation} ${secondNumerator}/${secondDenominator} nie ${operation === '+' ? 'dodawaj' : 'odejmuj'} mianowników.`;
}

export function generateLevel2(seed: number) {
  const random = createRandom(seed);
  const form = random.int(0, 4);
  if (form <= 1) return buildLevel2(seed, random, form === 1);
  if (form === 2) return buildDivision(seed, random);
  if (form === 3) return buildMixedProduct(seed, random);
  return buildMixedLong(seed, random);
}

function drawProper(random: ReturnType<typeof createRandom>, maxDenominator = 12): Fraction {
  for (;;) {
    const denominator = random.int(2, maxDenominator);
    const numerator = random.int(1, denominator - 1);
    if (gcd(numerator, denominator) === 1) return properFraction(numerator, denominator);
  }
}

function buildDivision(seed: number, random: ReturnType<typeof createRandom>, attempts = 0) {
  const first = drawProper(random), second = drawProper(random);
  const reciprocal = fraction(second.denominator, second.numerator);
  const leftBy = gcd(first.numerator, reciprocal.denominator), rightBy = gcd(reciprocal.numerator, first.denominator);
  const left = fraction(first.numerator / leftBy, first.denominator / rightBy);
  const right = fraction(reciprocal.numerator / rightBy, reciprocal.denominator / leftBy);
  const product = multiplyFractions(left, right);
  const trivial = first.numerator === second.numerator && first.denominator === second.denominator;
  if ((trivial || product.denominator > 36 || product.numerator > 200) && attempts < 100) return buildDivision(seed, random, attempts + 1);
  const canCancel = leftBy > 1 || rightBy > 1;
  const crossText = `${leftBy > 1 ? `Dzielisz ${first.numerator} i ${reciprocal.denominator} przez ${leftBy}.` : `${first.numerator} i ${reciprocal.denominator} nie mają wspólnego dzielnika.`} ${rightBy > 1 ? `Dzielisz ${reciprocal.numerator} i ${first.denominator} przez ${rightBy}.` : `${reciprocal.numerator} i ${first.denominator} nie mają wspólnego dzielnika.`}${canCancel ? '' : ' Tu nic nie skrócisz.'}`;
  const reverseLine: VNode[] = [{ k: 'box', body: [
    { k: 'frac', n: first.numerator, d: first.denominator }, { k: 'op', v: ':' }, { k: 'frac', n: second.numerator, d: second.denominator },
  ], result: [
    { k: 'frac', n: first.numerator, d: first.denominator }, { k: 'op', v: '·' }, { k: 'frac', n: reciprocal.numerator, d: reciprocal.denominator },
  ] }];
  const steps = [
    fractionStep('Zamień dzielenie na mnożenie przez odwrotność.', `Odwrotność to ten sam ułamek odwrócony do góry nogami. Dzielenie przez ${second.numerator}/${second.denominator} zamieniasz na mnożenie przez ${reciprocal.denominator === 1 ? reciprocal.numerator : `${reciprocal.numerator}/${reciprocal.denominator}`}.`, `${fractionLatex(first)} \\cdot ${fractionLatex(reciprocal)}`, { line: reverseLine, stage: 3 }),
    fractionStep('Sprawdź, czy da się skrócić na krzyż.', crossText, `${fractionLatex(first)} \\cdot ${fractionLatex(reciprocal)}`),
    fractionStep('Pomnóż liczniki i mianowniki.', `${left.numerator} · ${right.numerator} = ${product.numerator}. ${left.denominator} · ${right.denominator} = ${product.denominator}.`, fractionLatex(product)),
    ...simplifiedSteps(product),
  ];
  return task('ulamki-2', seed, `${fractionLatex(first)} : ${fractionLatex(second)}`, product, [{ name: 'Sposób 1: odwróć drugi ułamek', steps }], `Dzielenie przez ${fractionLatex(second)} to mnożenie przez ${fractionLatex(reciprocal)}.`);
}

function buildMixedProduct(seed: number, random: ReturnType<typeof createRandom>) {
  return buildMixedExpression(seed, random.int(1, 3), drawProper(random, 6), drawProper(random, 6), null, false);
}

function buildMixedLong(seed: number, random: ReturnType<typeof createRandom>) {
  for (let attempt = 0; attempt < 200; attempt++) {
    const whole = random.int(1, 3), part = drawProper(random, 6), other = drawProper(random, 6), last = drawProper(random, 6);
    const subtract = random.int(0, 1) === 1;
    const converted = fraction(whole * part.denominator + part.numerator, part.denominator);
    const product = multiplyFractions(converted, other);
    const resultNumerator = subtract
      ? product.numerator * last.denominator - last.numerator * product.denominator
      : product.numerator * last.denominator + last.numerator * product.denominator;
    if (resultNumerator <= 0 || lcm(product.denominator, last.denominator) > 36 || resultNumerator > 200) continue;
    return buildMixedExpression(seed, whole, part, other, last, subtract);
  }
  return buildMixedExpression(seed, 2, fraction(1, 4), fraction(2, 5), fraction(3, 10), false);
}

function buildMixedExpression(seed: number, whole: number, part: Fraction, other: Fraction, last: Fraction | null, subtract: boolean) {
  const converted = fraction(whole * part.denominator + part.numerator, part.denominator);
  const leftBy = gcd(converted.numerator, other.denominator), rightBy = gcd(other.numerator, converted.denominator);
  const crossLeft = fraction(converted.numerator / leftBy, converted.denominator / rightBy);
  const crossRight = fraction(other.numerator / rightBy, other.denominator / leftBy);
  const product = multiplyFractions(crossLeft, crossRight);
  const rawProduct = { numerator: crossLeft.numerator * crossRight.numerator, denominator: crossLeft.denominator * crossRight.denominator };
  const operation = subtract ? '−' : '+';
  const result = last
    ? fraction(subtract ? product.numerator * last.denominator - last.numerator * product.denominator : product.numerator * last.denominator + last.numerator * product.denominator, product.denominator * last.denominator)
    : product;
  const rest: VNode[] = last ? [{ k: 'op', v: operation }, { k: 'frac', n: last.numerator, d: last.denominator }] : [];
  const prompt = `${whole}${fractionLatex(part)} \\cdot ${fractionLatex(other)}${last ? ` ${operation} ${fractionLatex(last)}` : ''}`;
  const conversionText = `${whole} · ${part.denominator} = ${whole * part.denominator}, ${whole * part.denominator} + ${part.numerator} = ${converted.numerator}.`;
  const conversionLine: VNode[] = [
    { k: 'box', body: [{ k: 'mixed', w: whole, n: part.numerator, d: part.denominator }], result: [{ k: 'frac', n: converted.numerator, d: converted.denominator }] },
    { k: 'op', v: '·' }, { k: 'frac', n: other.numerator, d: other.denominator }, ...rest,
  ];
  const crossText = `${leftBy > 1 ? `Dzielisz ${converted.numerator} i ${other.denominator} przez ${leftBy}.` : `${converted.numerator} i ${other.denominator} nie mają wspólnego dzielnika.`} ${rightBy > 1 ? `Dzielisz ${other.numerator} i ${converted.denominator} przez ${rightBy}.` : `${other.numerator} i ${converted.denominator} nie mają wspólnego dzielnika.`}${leftBy === 1 && rightBy === 1 ? ' Tu nic nie skrócisz.' : ''}`;
  const cross: VNode = { k: 'cross', left: { n: converted.numerator, d: converted.denominator }, right: { n: other.numerator, d: other.denominator },
    a: leftBy > 1 ? { by: leftBy, top: crossLeft.numerator, bottom: crossRight.denominator } : null,
    b: rightBy > 1 ? { by: rightBy, top: crossRight.numerator, bottom: crossLeft.denominator } : null };
  const productLine: VNode[] = [{ k: 'box', body: [{ k: 'frac', n: crossLeft.numerator, d: crossLeft.denominator }, { k: 'op', v: '·' }, { k: 'frac', n: crossRight.numerator, d: crossRight.denominator }], result: [{ k: 'frac', n: rawProduct.numerator, d: rawProduct.denominator }] }, ...rest];
  const steps = [
    fractionStep('Zamień liczbę mieszaną na ułamek niewłaściwy.', conversionText, `${fractionLatex(converted)} \\cdot ${fractionLatex(other)}${last ? ` ${operation} ${fractionLatex(last)}` : ''}`, { line: conversionLine, stage: 1 }),
    fractionStep('Sprawdź, czy da się skrócić na krzyż.', crossText, `${fractionLatex(crossLeft)} \\cdot ${fractionLatex(crossRight)}${last ? ` ${operation} ${fractionLatex(last)}` : ''}`, { line: [cross, ...rest], stage: 4 }),
    fractionStep('Pomnóż liczniki i mianowniki.', `${crossLeft.numerator} · ${crossRight.numerator} = ${rawProduct.numerator}. ${crossLeft.denominator} · ${crossRight.denominator} = ${rawProduct.denominator}.`, `${fractionLatex(rawProduct)}${last ? ` ${operation} ${fractionLatex(last)}` : ''}`, { line: productLine, stage: 4 }),
    ...(last ? additionSteps(product, last, subtract) : simplifiedSteps(rawProduct)),
  ];
  const hint = `Liczbę mieszaną zamień na ułamek niewłaściwy, zanim pomnożysz: ${whole} ${part.numerator}/${part.denominator} to ${converted.numerator}/${converted.denominator}.`;
  return task('ulamki-2', seed, prompt, result, [{ name: 'Sposób 1: oblicz po kolei', steps }], hint);
}

function additionSteps(first: Fraction, second: Fraction, subtract: boolean) {
  const denominator = lcm(first.denominator, second.denominator);
  const firstMul = denominator / first.denominator, secondMul = denominator / second.denominator;
  const firstExpanded = first.numerator * firstMul, secondExpanded = second.numerator * secondMul;
  const numerator = subtract ? firstExpanded - secondExpanded : firstExpanded + secondExpanded;
  const operation = subtract ? '−' : '+';
  const raw = { numerator, denominator };
  const list: StepVisual = { stage: 5, line: [{ k: 'frac', n: first.numerator, d: first.denominator }, { k: 'op', v: operation }, { k: 'frac', n: second.numerator, d: second.denominator }], list: { d1: first.denominator, m1: multiples(first.denominator, denominator), d2: second.denominator, m2: multiples(second.denominator, denominator), lcm: denominator } };
  const expansion: VNode[] = [{ k: 'frac', n: first.numerator, d: first.denominator, ...(firstMul > 1 ? { mul: firstMul } : {}) }, { k: 'op', v: operation }, { k: 'frac', n: second.numerator, d: second.denominator, ...(secondMul > 1 ? { mul: secondMul } : {}) }];
  return [
    fractionStep('Znajdź wspólny mianownik.', `NWW to najmniejsza liczba, która dzieli się przez oba mianowniki. Wypisz wielokrotności i znajdź pierwszą wspólną: ${denominator}. NWW(${first.denominator}, ${second.denominator}) = ${denominator}.`, `${fractionLatex(first)} ${operation} ${fractionLatex(second)}`, list),
    fractionStep('Rozszerz oba ułamki.', `${firstMul > 1 ? `${denominator} : ${first.denominator} = ${firstMul}, więc pierwszy ułamek mnożysz przez ${firstMul}.` : `Pierwszy ułamek ma już mianownik ${denominator}, zostaje bez zmian.`} ${secondMul > 1 ? `${denominator} : ${second.denominator} = ${secondMul}, więc drugi ułamek mnożysz przez ${secondMul}.` : `Drugi ułamek ma już mianownik ${denominator}, zostaje bez zmian.`}`, `${fractionLatex({ numerator: firstExpanded, denominator })} ${operation} ${fractionLatex({ numerator: secondExpanded, denominator })}`, { stage: 5, line: expansion }),
    fractionStep(`${subtract ? 'Odejmij' : 'Dodaj'} liczniki, bo mianowniki są już takie same.`, `${firstExpanded} ${operation} ${secondExpanded} = ${numerator}. Mianownik ${denominator} zostaje.`, fractionLatex(raw)),
    ...simplifiedSteps(raw),
  ];
}

function multiples(divisor: number, common: number): number[] {
  const values = Array.from({ length: common / divisor }, (_, index) => (index + 1) * divisor);
  return values.length > 10 ? [...values.slice(0, 4), common] : values;
}

function buildLevel2(seed: number, random: ReturnType<typeof createRandom>, subtract: boolean, attempts = 0) {
  const firstDenominator = random.int(2, 12);
  const secondDenominator = random.int(2, 12);
  const firstNumerator = random.int(1, firstDenominator - 1);
  const secondNumerator = random.int(1, secondDenominator - 1);
  const valid = firstDenominator !== secondDenominator
    && lcm(firstDenominator, secondDenominator) <= 36
    && (lcm(firstDenominator, secondDenominator) === firstDenominator * secondDenominator || firstDenominator * secondDenominator <= 36)
    && gcd(firstNumerator, firstDenominator) === 1
    && gcd(secondNumerator, secondDenominator) === 1
    && (!subtract || firstNumerator * secondDenominator > secondNumerator * firstDenominator);
  if (!valid) {
    if (attempts >= 99) return fallback(seed);
    return buildLevel2(seed, random, subtract, attempts + 1);
  }

  const first = properFraction(firstNumerator, firstDenominator);
  const second = properFraction(secondNumerator, secondDenominator);
  const operation = subtract ? '−' : '+';
  const hint = makeHint(firstNumerator, firstDenominator, secondNumerator, secondDenominator, operation);
  const commonDenominator = lcm(firstDenominator, secondDenominator);
  const firstExpanded = firstNumerator * (commonDenominator / firstDenominator);
  const secondExpanded = secondNumerator * (commonDenominator / secondDenominator);
  const numerator = subtract ? firstExpanded - secondExpanded : firstExpanded + secondExpanded;
  const rawResult = { numerator, denominator: commonDenominator };
  const operationName = subtract ? 'Odejmij' : 'Dodaj';
  const firstMultiplicator = commonDenominator / firstDenominator;
  const secondMultiplicator = commonDenominator / secondDenominator;
  const multiples = (denominator: number) => {
    const values = Array.from({ length: Math.ceil(commonDenominator / denominator) }, (_, index) => (index + 1) * denominator);
    const shown = commonDenominator > denominator * 10 ? [...values.slice(0, 4), commonDenominator] : values;
    return shown.join(', ').replace(`${denominator * 4}, ${commonDenominator}`, `${denominator * 4}, …, ${commonDenominator}`);
  };
  const methods: Method[] = [{
    name: 'Sposób 1: wspólny mianownik z NWW',
    steps: [
      fractionStep(
        'Znajdź wspólny mianownik.',
        `NWW to najmniejsza liczba, która dzieli się bez reszty przez oba mianowniki. Wielokrotności ${firstDenominator}: ${multiples(firstDenominator)}. Wielokrotności ${secondDenominator}: ${multiples(secondDenominator)}. NWW(${firstDenominator}, ${secondDenominator}) = ${commonDenominator}.`,
        `${fractionLatex(first)} ${operation} ${fractionLatex(second)}`,
      ),
      fractionStep(
        'Rozszerz oba ułamki.',
        `${firstMultiplicator > 1 ? `${commonDenominator} : ${firstDenominator} = ${firstMultiplicator}, więc pierwszy ułamek mnożysz przez ${firstMultiplicator}.` : `Pierwszy ułamek ma już mianownik ${commonDenominator}, zostaje bez zmian.`} ${secondMultiplicator > 1 ? `${commonDenominator} : ${secondDenominator} = ${secondMultiplicator}, więc drugi ułamek mnożysz przez ${secondMultiplicator}.` : `Drugi ułamek ma już mianownik ${commonDenominator}, zostaje bez zmian.`}`,
        `\\frac{${firstExpanded}}{${commonDenominator}} ${operation} \\frac{${secondExpanded}}{${commonDenominator}}`,
        { stage: 5, line: [
          { k: 'frac', n: firstNumerator, d: firstDenominator, ...(firstMultiplicator > 1 ? { mul: firstMultiplicator } : {}) },
          { k: 'op', v: operation },
          { k: 'frac', n: secondNumerator, d: secondDenominator, ...(secondMultiplicator > 1 ? { mul: secondMultiplicator } : {}) },
        ] },
      ),
      fractionStep(
        `${operationName} liczniki, bo mianowniki są już takie same.`,
        `${firstExpanded} ${operation} ${secondExpanded} = ${numerator}. Mianownik ${commonDenominator} zostaje bez zmian.`,
        `\\frac{${numerator}}{${commonDenominator}}`,
      ),
      ...simplifiedSteps(rawResult),
    ],
  }];

  if (commonDenominator !== firstDenominator * secondDenominator) {
    const productDenominator = firstDenominator * secondDenominator;
    const productFirst = firstNumerator * secondDenominator;
    const productSecond = secondNumerator * firstDenominator;
    const productNumerator = subtract ? productFirst - productSecond : productFirst + productSecond;
    const productResult = { numerator: productNumerator, denominator: productDenominator };
    methods.push({
      name: 'Sposób 2: iloczyn mianowników',
      steps: [
        fractionStep(
          'Rozszerz oba ułamki, bo potrzebujesz wspólnego mianownika.',
          `${firstDenominator} · ${secondDenominator} = ${productDenominator}, więc wspólny mianownik to ${productDenominator}. Pierwszy ułamek mnożysz przez ${secondDenominator}, drugi przez ${firstDenominator}.`,
          `\\frac{${productFirst}}{${productDenominator}} ${operation} \\frac{${productSecond}}{${productDenominator}}`,
        ),
        fractionStep(
          `${operationName} liczniki, bo mianowniki są już takie same.`,
          `${productFirst} ${operation} ${productSecond} = ${productNumerator}. Mianownik ${productDenominator} zostaje.`,
          `\\frac{${productNumerator}}{${productDenominator}}`,
        ),
        ...simplifiedSteps(productResult),
      ],
    });
  }

  const methodSteps = methods[0].steps as Step[];
  if (methodSteps.length === 0) throw new Error('Rozwiązanie musi mieć co najmniej jeden krok.');
  return task('ulamki-2', seed, `${fractionLatex(first)} ${operation} ${fractionLatex(second)}`, rawResult, methods, hint);
}

function fallback(seed: number) {
  const result = { numerator: 5, denominator: 12 };
  const nwwSteps: Step[] = [
    fractionStep(
      'Znajdź wspólny mianownik.',
      'NWW to najmniejsza liczba, która dzieli się bez reszty przez oba mianowniki. Wielokrotności 4: 4, 8, 12. Wielokrotności 6: 6, 12. NWW(4, 6) = 12.',
      '\\frac{1}{4} + \\frac{1}{6}',
    ),
    fractionStep(
      'Rozszerz oba ułamki.',
      '12 : 4 = 3, więc pierwszy ułamek mnożysz przez 3. 12 : 6 = 2, więc drugi ułamek mnożysz przez 2.',
      '\\frac{3}{12} + \\frac{2}{12}',
    ),
    fractionStep(
      'Dodaj liczniki, bo mianowniki są już takie same.',
      '3 + 2 = 5. Mianownik 12 zostaje bez zmian.',
      '\\frac{5}{12}',
    ),
  ];
  const productSteps: Step[] = [
    fractionStep(
      'Rozszerz oba ułamki, bo potrzebujesz wspólnego mianownika.',
      'Pomnóż licznik i mianownik każdego ułamka przez mianownik drugiego ułamka.',
      '\\frac{6}{24} + \\frac{4}{24}',
    ),
    fractionStep(
      'Dodaj liczniki, bo mianowniki są już takie same.',
      '6 + 4 = 10. Mianownik 24 zostaje bez zmian.',
      '\\frac{10}{24}',
    ),
    ...simplifiedSteps({ numerator: 10, denominator: 24 }),
  ];
  return task('ulamki-2', seed, '\\frac{1}{4} + \\frac{1}{6}', result, [
    { name: 'Sposób 1: wspólny mianownik z NWW', steps: nwwSteps },
    { name: 'Sposób 2: iloczyn mianowników', steps: productSteps },
  ], makeHint(1, 4, 1, 6, '+'));
}
