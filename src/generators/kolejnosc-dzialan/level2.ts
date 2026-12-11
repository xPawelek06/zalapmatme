import { createRandom } from '../../lib/random';
import { divisionHint, task } from './shared';

export function generateLevel2(seed: number) {
  return buildLevel2(seed, createRandom(seed));
}

function buildLevel2(seed: number, random: ReturnType<typeof createRandom>, attempts = 0) {
  const form = random.int(0, 4);
  let expression: string, value: number, steps: string[], labels: string[];
  if (form === 0) {
    const divisor = random.int(2, 20), quotient = random.int(2, 5), multiplier = random.int(2, 20);
    const dividend = divisor * quotient;
    expression = `${dividend} : ${divisor} · ${multiplier}`;
    value = quotient * multiplier;
    steps = [`${quotient} · ${multiplier}`, `${value}`];
    labels = ['Podziel od lewej, bo mnożenie i dzielenie są równorzędne.', 'Pomnóż, bo zostało już tylko mnożenie.'];
  } else if (form === 1) {
    const first = random.int(2, 20), divisor = random.int(2, 20), multiplier = random.int(2, 20);
    if (first % divisor !== 0) {
      if (attempts >= 99) return fallback(seed);
      return buildLevel2(seed, random, attempts + 1);
    }
    const quotient = first / divisor;
    expression = `${first} · ${multiplier} : ${divisor}`;
    value = quotient * multiplier;
    steps = [`${first * multiplier} : ${divisor}`, `${value}`];
    labels = ['Pomnóż od lewej, bo mnożenie i dzielenie są równorzędne.', 'Podziel, bo zostało już tylko dzielenie.'];
  } else if (form === 2 || form === 3) {
    const second = random.int(2, 10), divisor = random.int(2, 5), quotient = random.int(2, 5), multiplier = random.int(2, 20);
    const first = form === 2 ? quotient * divisor - second : quotient * divisor + second;
    if (first < 2 || first > 20) {
      if (attempts >= 99) return fallback(seed);
      return buildLevel2(seed, random, attempts + 1);
    }
    expression = form === 2 ? `(${first} + ${second}) : ${divisor} · ${multiplier}` : `(${first} − ${second}) : ${divisor} · ${multiplier}`;
    value = quotient * multiplier;
    steps = [`${quotient * divisor} : ${divisor} · ${multiplier}`, `${quotient} · ${multiplier}`, `${value}`];
    labels = [
      form === 2 ? 'Dodaj w nawiasie, bo nawias ma pierwszeństwo.' : 'Odejmij w nawiasie, bo nawias ma pierwszeństwo.',
      'Podziel od lewej, bo mnożenie i dzielenie są równorzędne.',
      'Pomnóż, bo zostało już tylko mnożenie.',
    ];
  } else {
    const divisor = random.int(2, 5), quotient = random.int(2, 4);
    const product = random.int(2, Math.floor(20 / quotient)), first = random.int(product * quotient, 20);
    expression = `${first} − ${product} · ${divisor * quotient} : ${divisor}`;
    value = first - product * quotient;
    steps = [`${first} − ${product * divisor * quotient} : ${divisor}`, `${first} − ${product * quotient}`, `${value}`];
    labels = [
      'Pomnóż od lewej, bo mnożenie i dzielenie są równorzędne.',
      'Podziel od lewej, bo mnożenie i dzielenie są równorzędne.',
      'Odejmij, bo zostało już tylko odejmowanie.',
    ];
  }
  if (value > 200) {
    if (attempts >= 99) return fallback(seed);
    return buildLevel2(seed, random, attempts + 1);
  }
  return task('kolejnosc-2', seed, expression, value, steps, labels, divisionHint(expression, value));
}

function fallback(seed: number) {
  return task('kolejnosc-2', seed, '(18 − 6) : 3 · 2', 8, ['12 : 3 · 2', '4 · 2', '8'], [
    'Odejmij w nawiasie, bo nawias ma pierwszeństwo.',
    'Podziel od lewej, bo mnożenie i dzielenie są równorzędne.',
    'Pomnóż, bo zostało już tylko mnożenie.',
  ], divisionHint('(18 − 6) : 3 · 2', 8));
}
