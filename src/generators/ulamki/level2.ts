import { createRandom } from '../../lib/random';
import { gcd, lcm } from '../../lib/fraction';
import type { Method, Step } from '../index';
import { fractionLatex, fractionStep, properFraction, simplifiedSteps, task } from './shared';

function makeHint(firstNumerator: number, firstDenominator: number, secondNumerator: number, secondDenominator: number, operation: string): string {
  return `Najpierw sprowadź ułamki do wspólnego mianownika. W zadaniu ${firstNumerator}/${firstDenominator} ${operation} ${secondNumerator}/${secondDenominator} nie ${operation === '+' ? 'dodawaj' : 'odejmuj'} mianowników.`;
}

export function generateLevel2(seed: number) {
  const random = createRandom(seed);
  return buildLevel2(seed, random, random.int(0, 1) === 1);
}

function buildLevel2(seed: number, random: ReturnType<typeof createRandom>, subtract: boolean, attempts = 0) {
  const firstDenominator = random.int(2, 12);
  const secondDenominator = random.int(2, 12);
  const firstNumerator = random.int(1, firstDenominator - 1);
  const secondNumerator = random.int(1, secondDenominator - 1);
  const valid = firstDenominator !== secondDenominator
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
        `\\frac{${firstExpanded}}{${commonDenominator}} ${operation} \\frac{${secondExpanded}}{${commonDenominator}}`,
      ),
      fractionStep(
        'Rozszerz oba ułamki.',
        `${commonDenominator} : ${firstDenominator} = ${firstMultiplicator}, więc pierwszy ułamek mnożysz przez ${firstMultiplicator}. ${commonDenominator} : ${secondDenominator} = ${secondMultiplicator}, więc drugi ułamek mnożysz przez ${secondMultiplicator}.`,
        `\\frac{${firstExpanded}}{${commonDenominator}} ${operation} \\frac{${secondExpanded}}{${commonDenominator}}`,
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
          'Pomnóż licznik i mianownik każdego ułamka przez mianownik drugiego ułamka.',
          `\\frac{${productFirst}}{${productDenominator}} ${operation} \\frac{${productSecond}}{${productDenominator}}`,
        ),
        fractionStep(
          `${operationName} liczniki, bo mianowniki są już takie same.`,
          'Mianownik zostaw bez zmian. Wykonaj działanie na licznikach.',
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
      '\\frac{3}{12} + \\frac{2}{12}',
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
