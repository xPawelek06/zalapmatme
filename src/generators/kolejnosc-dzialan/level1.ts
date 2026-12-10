import { createRandom } from '../../lib/random';
import { task } from './shared';

export function generateLevel1(seed: number) {
  return buildLevel1(seed, createRandom(seed));
}

function buildLevel1(seed: number, random: ReturnType<typeof createRandom>, attempts = 0) {
  const form = random.int(0, 5);
  const a = random.int(1, 30), b = random.int(2, 10), c = random.int(2, 10);
  const k = random.int(2, 10);
  const divisor = form === 2 || form === 3 ? b : c;
  const multiple = divisor * k;
  const forms = [
    [`${a} + ${b} · ${c}`, a + b * c, [`${a} + ${b * c}`, `${a + b * c}`]],
    [`${a} − ${b} · ${c}`, a - b * c, [`${a} − ${b * c}`, `${a - b * c}`]],
    [`${a} + ${multiple} : ${divisor}`, a + k, [`${a} + ${k}`, `${a + k}`]],
    [`${a} − ${multiple} : ${divisor}`, a - k, [`${a} − ${k}`, `${a - k}`]],
    [`${b} · ${c} + ${a}`, b * c + a, [`${b * c} + ${a}`, `${b * c + a}`]],
    [`${multiple} : ${divisor} − ${a}`, k - a, [`${k} − ${a}`, `${k - a}`]],
  ] as const;
  const selected = forms[form];
  if (selected[1] < 0) {
    if (attempts >= 99) return task('kolejnosc-1', seed, '5 + 3 · 4', 17, ['5 + 12', '17'], ['Pomnóż najpierw, bo mnożenie ma pierwszeństwo przed dodawaniem.', 'Dodaj, bo zostało już tylko dodawanie.']);
    return buildLevel1(seed, random, attempts + 1);
  }
  const hint = form <= 3 ? `Nie licz po kolei od lewej. Najpierw wykonaj mnożenie lub dzielenie w ${selected[0]}. Wynik tego zadania to ${selected[1]}.` : undefined;
  const firstLabel = form === 0 || form === 1 || form === 4
    ? `Pomnóż najpierw, bo mnożenie ma pierwszeństwo przed ${form === 1 ? 'odejmowaniem' : 'dodawaniem'}.`
    : `Podziel najpierw, bo dzielenie ma pierwszeństwo przed ${form === 3 || form === 5 ? 'odejmowaniem' : 'dodawaniem'}.`;
  const lastLabel = form === 1 || form === 3 || form === 5 ? 'Odejmij, bo zostało już tylko odejmowanie.' : 'Dodaj, bo zostało już tylko dodawanie.';
  return task('kolejnosc-1', seed, selected[0], selected[1], [...selected[2]], [firstLabel, lastLabel], hint);
}
