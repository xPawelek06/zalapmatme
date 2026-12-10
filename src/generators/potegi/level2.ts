import { createRandom } from '../../lib/random';
import { box, countWord, int, makeTask, op, paren, pow, powerAnswer, resultStep, step, sup, times } from './shared';

// Formy kolejno według ziarna: aᵐ · aⁿ, aᵐ : aⁿ. Wynik jako potęga.
export function generateLevel2(seed: number) {
  const random = createRandom(seed);
  const a = random.int(2, 10);
  if ((seed - 1) % 2 === 0) {
    for (;;) {
      const m = random.int(2, 7), n = random.int(2, 7);
      if (m + n <= 9) return product(seed, a, m, n);
    }
  }
  for (;;) {
    const m = random.int(4, 9), n = random.int(2, 7);
    if (m - n >= 2) return quotient(seed, a, m, n);
  }
}

function product(seed: number, a: number, m: number, n: number) {
  const steps = [
    step('Zapisz obie potęgi jako mnożenie.', `${a}${sup(m)} to ${countWord(m)} razy ${a}, a ${a}${sup(n)} to ${countWord(n)} razy ${a}.`,
      [box([pow([int(a)], m), op('·'), pow([int(a)], n)], [...paren(times(a, m)), op('·'), ...paren(times(a, n))])], 2),
    step('Policz, ile razy mnożysz tę podstawę.', `Razem mnożysz ${a} przez siebie ${m} + ${n} = ${m + n} razy. Dlatego przy mnożeniu potęg o tej samej podstawie wykładniki dodajesz.`,
      [box([...paren(times(a, m)), op('·'), ...paren(times(a, n))], [pow([int(a)], m + n)])], 2),
    resultStep(`Wynik: ${a}${sup(m + n)}.`, [pow([int(a)], m + n)]),
  ];
  return makeTask('potegi-2', seed, `${a}^{${m}} \\cdot ${a}^{${n}}`, powerAnswer(a, m + n), [{ name: 'Sposób 1: rozpisz i dodaj wykładniki', steps }],
    `Wykładników nie mnożysz: ${a}${sup(m)} · ${a}${sup(n)} = ${a}${sup(m + n)}, a nie ${a}${sup(m * n)}.`);
}

function quotient(seed: number, a: number, m: number, n: number) {
  const steps = [
    step('Zapisz obie potęgi jako mnożenie.', `${a}${sup(m)} to ${countWord(m)} razy ${a}, a ${a}${sup(n)} to ${countWord(n)} razy ${a}.`,
      [box([pow([int(a)], m), op(':'), pow([int(a)], n)], [...paren(times(a, m)), op(':'), ...paren(times(a, n))])], 2),
    step('Skróć te same czynniki.', `Dzielenie przez ${a}${sup(n)} zabiera ${n} z ${m} czynników ${a}. Zostaje ${m} − ${n} = ${m - n}. Dlatego przy dzieleniu potęg o tej samej podstawie wykładniki odejmujesz.`,
      [box([...paren(times(a, m)), op(':'), ...paren(times(a, n))], [pow([int(a)], m - n)])], 2),
    resultStep(`Wynik: ${a}${sup(m - n)}.`, [pow([int(a)], m - n)]),
  ];
  const wrong = m % n === 0 ? `, a nie ${a}${sup(m / n)}` : '';
  return makeTask('potegi-2', seed, `${a}^{${m}} : ${a}^{${n}}`, powerAnswer(a, m - n), [{ name: 'Sposób 1: rozpisz i odejmij wykładniki', steps }],
    `Przy dzieleniu wykładniki odejmujesz: ${a}${sup(m)} : ${a}${sup(n)} = ${a}${sup(m - n)}${wrong}.`);
}
