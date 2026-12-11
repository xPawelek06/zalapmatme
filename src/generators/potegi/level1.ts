import { createRandom } from '../../lib/random';
import { fraction, gcd } from '../../lib/fraction';
import type { Step } from '../index';
import type { VNode } from '../visual';
import { box, factors, int, makeTask, num, paren, pow, resultStep, step, sup, times, timesText } from './shared';

// Formy kolejno według ziarna: a², a³, 2ⁿ, (−a)ⁿ, −aⁿ, (p/q)².
export function generateLevel1(seed: number) {
  const random = createRandom(seed);
  const form = (seed - 1) % 6;
  if (form === 0) return valueTask(seed, random.int(2, 15), 2);
  if (form === 1) return valueTask(seed, random.int(3, 5), 3);
  if (form === 2) return valueTask(seed, 2, random.int(2, 10));
  if (form === 3) return negativeBaseTask(seed, random.int(2, 5), random.int(2, 3));
  if (form === 4) return minusOutsideTask(seed, random.int(2, 5), random.int(2, 3));
  for (let attempt = 0; attempt < 100; attempt++) {
    const p = random.int(1, 5), q = random.int(2, 6);
    if (p < q && gcd(p, q) === 1) return fractionTask(seed, p, q);
  }
  return valueTask(seed, 5, 2); // zadanie awaryjne ze specu: 5² = 25
}

/** „3 · 3 = 9, 9 · 3 = 27” dla kolejnych mnożeń. */
function chain(base: number, exponent: number): { text: string; value: number } {
  let value = base;
  const parts: string[] = [];
  for (let index = 1; index < exponent; index++) {
    const next = value * base;
    parts.push(`${num(value, index === 1)} · ${num(base, true)} = ${num(next)}`);
    value = next;
  }
  return { text: parts.join(', '), value };
}

function expandStep(base: number, exponent: number, line: (inner: VNode[]) => VNode[]): Step {
  const shown = num(base, true);
  return step(
    'Zapisz potęgę jako mnożenie.',
    `Wykładnik ${exponent} mówi, ile czynników ${shown} stoi w mnożeniu: ${shown}${sup(exponent)} = ${timesText(base, exponent)}.`,
    line([box([pow(base < 0 ? paren([int(base)]) : [int(base)], exponent)], times(base, exponent))]),
    3,
  );
}

function valueTask(seed: number, base: number, exponent: number) {
  const { text, value } = chain(base, exponent);
  const steps = [
    expandStep(base, exponent, (inner) => inner),
    step('Pomnóż od lewej.', `${text}.`, [box(times(base, exponent), [int(value)])], 3),
    resultStep(`Wynik: ${value}.`, [int(value)]),
  ];
  return makeTask('potegi-1', seed, `${base}^{${exponent}}`, { kind: 'integer', value }, [{ name: 'Sposób 1: rozpisz i policz', steps }],
    base * exponent === value
      ? `${base}${sup(exponent)} = ${timesText(base, exponent)} = ${value}. Wykładnik mówi, ile czynników ${base} stoi w mnożeniu, a nie przez ile mnożysz.`
      : `${base}${sup(exponent)} = ${timesText(base, Math.min(exponent, 4))}${exponent > 4 ? ' · …' : ''} = ${value}, a nie ${base} · ${exponent} = ${base * exponent}. Wykładnik mówi, ile czynników ${base} stoi w mnożeniu.`);
}

function minusHint(a: number, exponent: number): string {
  if (exponent === 2) return `−${a}² = −(${a} · ${a}) = −${a * a}, a (−${a})² = (−${a}) · (−${a}) = ${a * a}. Nawias decyduje, czy minus jest potęgowany.`;
  return `−${a}³ i (−${a})³ dają tu to samo, −${a ** 3}, bo wykładnik 3 jest nieparzysty. Przy kwadracie już nie: −${a}² = −${a * a}, a (−${a})² = ${a * a}.`;
}

function negativeBaseTask(seed: number, a: number, exponent: number) {
  const { text, value } = chain(-a, exponent);
  const sign = exponent % 2 === 0 ? 'Parzysta liczba minusów daje plus.' : 'Nieparzysta liczba minusów daje minus.';
  const steps = [
    expandStep(-a, exponent, (inner) => inner),
    step('Pomnóż od lewej, pilnując znaku.', `${text}. ${sign}`, [box(times(-a, exponent), [int(value)])], 3),
    resultStep(`Wynik: ${num(value)}.`, [int(value)]),
  ];
  return makeTask('potegi-1', seed, `(−${a})^{${exponent}}`, { kind: 'integer', value }, [{ name: 'Sposób 1: rozpisz i policz', steps }],
    minusHint(a, exponent));
}

function minusOutsideTask(seed: number, a: number, exponent: number) {
  const { text, value } = chain(a, exponent);
  const steps = [
    step(
      'Minus stoi przed potęgą, poza nawiasem.',
      `Do potęgi podnosisz tylko ${a}, a minus zostaje przed wynikiem. ${a}${sup(exponent)} = ${timesText(a, exponent)}, czyli ${factors(exponent)} ${a}.`,
      [{ k: 'neg', body: [box([pow([int(a)], exponent)], times(a, exponent))] }],
      3,
    ),
    step('Pomnóż od lewej i dopisz minus.', `${text}, więc −${a}${sup(exponent)} = −${value}.`, [{ k: 'neg', body: [box(times(a, exponent), [int(value)])] }], 3),
    resultStep(`Wynik: −${value}.`, [int(-value)]),
  ];
  return makeTask('potegi-1', seed, `−${a}^{${exponent}}`, { kind: 'integer', value: -value }, [{ name: 'Sposób 1: rozpisz i policz', steps }],
    minusHint(a, exponent));
}

function fractionTask(seed: number, p: number, q: number) {
  const result = fraction(p * p, q * q);
  const base: VNode = { k: 'frac', n: p, d: q };
  const steps = [
    step(
      'Podnieś licznik i mianownik do kwadratu.',
      `(${p}/${q})² = ${p}/${q} · ${p}/${q}. Ułamki mnożysz licznik przez licznik i mianownik przez mianownik: ${p} · ${p} = ${p * p}, ${q} · ${q} = ${q * q}.`,
      [box([pow([base], 2)], [{ k: 'frac', n: result.numerator, d: result.denominator }])],
      3,
    ),
    resultStep(`Wynik: ${result.numerator}/${result.denominator}.`, [{ k: 'frac', n: result.numerator, d: result.denominator }]),
  ];
  return makeTask('potegi-1', seed, `\\left(\\frac{${p}}{${q}}\\right)^{2}`, { kind: 'fraction', num: result.numerator, den: result.denominator },
    [{ name: 'Sposób 1: licznik i mianownik do potęgi', steps }],
    p === 1
      ? `Do potęgi podnosisz i licznik, i mianownik: (1/${q})² = 1/${q * q}, a nie 1/${2 * q} (to byłoby 1/${q} · 1/2).`
      : `Do potęgi podnosisz i licznik, i mianownik: (${p}/${q})² = ${p * p}/${q * q}, a nie ${p * p}/${q}.`);
}
