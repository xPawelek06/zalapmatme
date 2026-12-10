import { createRandom } from '../../lib/random';
import type { Step } from '../index';
import type { VNode } from '../visual';
import { box, factors, int, makeTask, op, paren, pow, powerAnswer, resultStep, step, sup } from './shared';

// Formy kolejno według ziarna: (aᵐ)ⁿ, (aᵐ)ⁿ · aᵏ, aᵐ · aⁿ : aᵏ. Wykładniki 2–6, wynik a^r, r od 2 do 24.
export function generateLevel3(seed: number) {
  const random = createRandom(seed);
  const a = random.int(2, 7);
  const form = (seed - 1) % 3;
  for (let attempt = 0; attempt < 100; attempt++) {
    const m = random.int(2, 6), n = random.int(2, 6), k = random.int(2, 6);
    if (form === 0 && m * n <= 24) return powerOfPower(seed, a, m, n);
    if (form === 1 && m * n + k <= 24) return powerTimes(seed, a, m, n, k);
    if (form === 2 && m + n - k >= 2) return productQuotient(seed, a, m, n, k);
  }
  return powerOfPower(seed, 2, 3, 2); // zadanie awaryjne ze specu: (2³)² = 2⁶
}

const p = (a: number, e: number): VNode => pow([int(a)], e);
const nested = (a: number, m: number, n: number): VNode => pow(paren([p(a, m)]), n);

function powerStep(a: number, m: number, n: number, rest: VNode[]): Step {
  return step('Potęga potęgi: wykładniki mnożysz.',
    `W (${a}${sup(m)})${sup(n)} stoi ${factors(n)} ${a}${sup(m)}, a każdy z nich to ${factors(m)} ${a}. Razem ${m} · ${n} = ${factors(m * n)} ${a}.`,
    [box([nested(a, m, n)], [p(a, m * n)]), ...rest], 1);
}

function powerOfPower(seed: number, a: number, m: number, n: number) {
  const steps = [powerStep(a, m, n, []), resultStep(`Wynik: ${a}${sup(m * n)}.`, [p(a, m * n)])];
  return makeTask('potegi-3', seed, `(${a}^{${m}})^{${n}}`, powerAnswer(a, m * n), [{ name: 'Sposób 1: reguła po regule', steps }], hint(a, m, n));
}

function powerTimes(seed: number, a: number, m: number, n: number, k: number) {
  const first = m * n;
  const steps = [
    powerStep(a, m, n, [op('·'), p(a, k)]),
    step('Mnożenie potęg o tej samej podstawie: wykładniki dodajesz.', `${a}${sup(first)} · ${a}${sup(k)}. Wykładniki: ${first} + ${k} = ${first + k}.`,
      [box([p(a, first), op('·'), p(a, k)], [p(a, first + k)])], 2),
    resultStep(`Wynik: ${a}${sup(first + k)}.`, [p(a, first + k)]),
  ];
  return makeTask('potegi-3', seed, `(${a}^{${m}})^{${n}} \\cdot ${a}^{${k}}`, powerAnswer(a, first + k), [{ name: 'Sposób 1: reguła po regule', steps }], hint(a, m, n));
}

function productQuotient(seed: number, a: number, m: number, n: number, k: number) {
  const sum = m + n;
  const steps = [
    step('Mnożenie potęg o tej samej podstawie: wykładniki dodajesz.', `Liczysz od lewej: ${a}${sup(m)} · ${a}${sup(n)}. Wykładniki: ${m} + ${n} = ${sum}.`,
      [box([p(a, m), op('·'), p(a, n)], [p(a, sum)]), op(':'), p(a, k)], 2),
    step('Dzielenie potęg o tej samej podstawie: wykładniki odejmujesz.', `${a}${sup(sum)} : ${a}${sup(k)}. Wykładniki: ${sum} − ${k} = ${sum - k}.`,
      [box([p(a, sum), op(':'), p(a, k)], [p(a, sum - k)])], 2),
    resultStep(`Wynik: ${a}${sup(sum - k)}.`, [p(a, sum - k)]),
  ];
  return makeTask('potegi-3', seed, `${a}^{${m}} \\cdot ${a}^{${n}} : ${a}^{${k}}`, powerAnswer(a, sum - k), [{ name: 'Sposób 1: reguła po regule', steps }],
    m * n === sum
      ? `Mnożysz potęgi, więc wykładniki dodajesz: ${a}${sup(m)} · ${a}${sup(n)} = ${a}${sup(sum)}. Tu ${m} · ${n} też daje ${sum}, ale wykładniki mnożysz tylko w potędze potęgi.`
      : `Mnożysz potęgi, więc wykładniki dodajesz: ${a}${sup(m)} · ${a}${sup(n)} = ${a}${sup(sum)}, a nie ${a}${sup(m * n)}. Mnożysz je tylko w potędze potęgi.`);
}

function hint(a: number, m: number, n: number): string {
  return `(${a}${sup(m)})${sup(n)} = ${Array.from({ length: Math.min(n, 3) }, () => `${a}${sup(m)}`).join(' · ')}${n > 3 ? ' · …' : ''} = ${a}${sup(m * n)}, więc w potędze potęgi wykładniki mnożysz. Dodajesz je tylko przy mnożeniu potęg.`;
}
