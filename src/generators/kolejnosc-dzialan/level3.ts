import { createRandom } from '../../lib/random';
import { powerHint, task } from './shared';

export function generateLevel3(seed: number) {
  return buildLevel3(seed, createRandom(seed));
}

function buildLevel3(seed: number, random: ReturnType<typeof createRandom>, attempts = 0) {
  const form = random.int(0, 3), a = random.int(1, 10), b = random.int(1, 10), c = random.int(2, 6);
  let expression: string, value: number, steps: string[], labels: string[];
  if (form === 0) {
    const first = random.int(1, 10), base = random.int(1, 10), multiplier = random.int(2, 6);
    expression = `${first} − ${base}^{2} · ${multiplier}`;
    value = first - base * base * multiplier;
    if (value < -100) {
      if (attempts >= 99) return fallback(seed);
      return buildLevel3(seed, random, attempts + 1);
    }
    steps = [`${first} − ${base * base} · ${multiplier}`, `${first} − ${base * base * multiplier}`, `${value}`];
    labels = [
      'Podnieś do kwadratu, bo potęga ma pierwszeństwo.',
      'Pomnóż, bo mnożenie ma pierwszeństwo przed odejmowaniem.',
      'Odejmij, bo zostało już tylko odejmowanie.',
    ];
  } else if (form === 1) {
    const difference = a - b;
    if (difference * difference % c !== 0) {
      if (attempts >= 99) return fallback(seed);
      return buildLevel3(seed, random, attempts + 1);
    }
    expression = `(${a} − ${b})^{2} : ${c}`;
    value = difference * difference / c;
    steps = [`(${difference})^{2} : ${c}`, `${difference * difference} : ${c}`, `${value}`];
    labels = [
      'Oblicz nawias, bo nawias ma pierwszeństwo.',
      'Podnieś do kwadratu, bo potęga ma pierwszeństwo przed dzieleniem.',
      'Podziel, bo zostało już tylko dzielenie.',
    ];
  } else if (form === 2) {
    expression = `−${a}^{2} + ${b}`;
    value = -(a * a) + b;
    steps = [`−${a * a} + ${b}`, `${value}`];
    labels = [
      'Podnieś do kwadratu, bo potęga ma pierwszeństwo przed dodawaniem.',
      'Dodaj, bo zostało już tylko dodawanie.',
    ];
  } else {
    expression = `(−${a})^{2} − ${b} · ${c}`;
    value = a * a - b * c;
    steps = [`${a * a} − ${b} · ${c}`, `${a * a} − ${b * c}`, `${value}`];
    labels = [
      'Podnieś do kwadratu, bo potęga ma pierwszeństwo.',
      'Pomnóż, bo mnożenie ma pierwszeństwo przed odejmowaniem.',
      'Odejmij, bo zostało już tylko odejmowanie.',
    ];
  }
  const base = a;
  const hint = form >= 2 ? powerHint(expression, base, base * base) : undefined;
  return task('kolejnosc-3', seed, expression, value, steps, labels, hint);
}

function fallback(seed: number) {
  return task('kolejnosc-3', seed, '20 − 3^{2} · 2', 2, ['20 − 9 · 2', '20 − 18', '2'], [
    'Podnieś do kwadratu, bo potęga ma pierwszeństwo.',
    'Pomnóż, bo mnożenie ma pierwszeństwo przed odejmowaniem.',
    'Odejmij, bo zostało już tylko odejmowanie.',
  ]);
}
