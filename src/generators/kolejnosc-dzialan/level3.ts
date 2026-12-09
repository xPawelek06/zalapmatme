import { createRandom } from '../../lib/random';
import { powerHint, task } from './shared';

export function generateLevel3(seed: number) {
  return buildLevel3(seed, createRandom(seed));
}

function buildLevel3(seed: number, random: ReturnType<typeof createRandom>, attempts = 0) {
  const form = random.int(0, 3), a = random.int(1, 10), b = random.int(1, 10), c = random.int(2, 6);
  let expression: string, value: number, steps: string[];
  if (form === 0) {
    const first = random.int(1, 10), base = random.int(1, 10), multiplier = random.int(2, 6);
    expression = `${first} − ${base}^{2} · ${multiplier}`;
    value = first - base * base * multiplier;
    if (value < -100) {
      if (attempts >= 99) return task('kolejnosc-3', seed, '20 − 3^{2} · 2', 2, ['20 − 9 · 2', '20 − 18', '2']);
      return buildLevel3(seed, random, attempts + 1);
    }
    steps = [`${first} − ${base * base} · ${multiplier}`, `${first} − ${base * base * multiplier}`, `${value}`];
  } else if (form === 1) {
    const diff = Math.abs(a - b);
    expression = `(${a} − ${b})^{2} : ${c}`;
    if (diff * diff % c !== 0) {
      if (attempts >= 99) return task('kolejnosc-3', seed, '20 − 3^{2} · 2', 2, ['20 − 9 · 2', '20 − 18', '2']);
      return buildLevel3(seed, random, attempts + 1);
    }
    value = diff * diff / c; steps = [`${diff * diff} : ${c}`, `${value}`];
  } else if (form === 2) {
    expression = `−${a}^{2} + ${b}`; value = -(a * a) + b;
    steps = [`−${a * a} + ${b}`, `${value}`];
  } else {
    expression = `(−${a})^{2} − ${b} · ${c}`; value = a * a - b * c;
    steps = [`${a * a} − ${b} · ${c}`, `${a * a} − ${b * c}`, `${value}`];
  }
  return task('kolejnosc-3', seed, expression, value, steps, form >= 2 ? powerHint() : undefined);
}
