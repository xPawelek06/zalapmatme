import { createRandom } from '../../lib/random';
import { buildOrderedTask } from './engine';

const FALLBACKS: Candidate[] = [
  { expression: '40 − (3 + 2·4)^2 : 11 + 6·(8 − 5)', hint: 'W nawiasie też obowiązuje kolejność: (3 + 2 · 4) to 3 + 8 = 11, a nie 5 · 4 = 20.' },
  { expression: '(3 + 5)·4 − 6^2 : 9' },
  { expression: '3·(7 − 4)^2 − (5 + 7) : 4' },
  { expression: '(9 − 3)^2 : 4 + 5·2 − 7' },
  { expression: '−5^2 + 4·(9 − 6)', hint: '−5² to −(5 · 5) = −25, a (−5)² = (−5) · (−5) = 25. Potęga dotyczy tylko liczby tuż pod nią.' },
];

// Forma zależy od ziarna po kolei (kolejne ziarna = kolejne formy), potem szukamy liczb tylko dla niej.
export function generateLevel3(seed: number) {
  const random = createRandom(seed);
  const form = (seed - 1) % 5;
  for (let attempt = 0; attempt < 2000; attempt++) {
    const numbers = Array.from({ length: 8 }, () => random.int(1, 12));
    const candidate = makeCandidate(form, numbers);
    if (candidate && !TRIVIAL.test(candidate.expression) && isValid(candidate)) return buildOrderedTask('kolejnosc-3', seed, candidate.expression, candidate.hint, true);
  }
  const fallback = FALLBACKS[form]!;
  return buildOrderedTask('kolejnosc-3', seed, fallback.expression, fallback.hint, true);
}

// Mnożenie i dzielenie przez 1 nic nie uczy.
const TRIVIAL = /(?:·|: )1(?!\d)|(?<!\d)1·/;
// To samo po policzeniu nawiasów: mnożenie lub dzielenie przez 1, 0 albo −1 w którymś kroku.
const TRIVIAL_STEP = /[·:] (?:1|0|\(−1\))(?![\d])|(?<![\d−])(?:1|0) ·|(\d+) : \1(?!\d)/;

interface Candidate { expression: string; hint?: string }

function makeCandidate(form: number, values: number[]): Candidate | null {
  const [a, b, c, d, e, f, g, h] = values;
  if ([a, b, c, d, e, f, g, h].some((value) => value === undefined)) return null;
  const expressions = [
    `${a} − (${b} + ${c}·${d})^2 : ${e} + ${f}·(${g} − ${h})`,
    `(${a} + ${b})·${c} − ${d}^2 : ${e}`,
    `${a}·(${b} − ${c})^2 − (${d} + ${e}) : ${f}`,
    `(${a} − ${b})^2 : ${c} + ${d}·${e} − ${f}`,
    `−${a}^2 + ${b}·(${c} − ${d})`,
  ];
  const expression = expressions[form];
  if (!expression) return null;
  if (form === 0 && b + c * d > 12) return null;
  if (form === 1 && (a + b < 2 || a + b > 12 || d < 2)) return null;
  if (form === 2 && (b - c < 2 || b - c > 12 || d + e > 12)) return null;
  if (form === 3 && (a - b < 2 || a - b > 12 || d < 2 || e < 2)) return null;
  if (form === 4 && a < 2) return null;
  if (form === 0) return { expression, hint: `W nawiasie też obowiązuje kolejność: (${b} + ${c} · ${d}) to ${b} + ${c * d} = ${b + c * d}, a nie ${b + c} · ${d} = ${(b + c) * d}.` };
  if (form === 4 && a !== 1) return { expression, hint: `−${a}² to −(${a} · ${a}) = −${a * a}, a (−${a})² = (−${a}) · (−${a}) = ${a * a}. Potęga dotyczy tylko liczby tuż pod nią.` };
  return { expression };
}

function isValid(candidate: Candidate): boolean {
  try {
    const task = buildOrderedTask('kolejnosc-3', 1, candidate.expression);
    const literals = candidate.expression.match(/\d+/g)?.map(Number) ?? [];
    const answer = task.answer.kind === 'integer' ? task.answer.value : Infinity;
    return literals.length >= 4
      && literals.every((value) => value >= 1 && value <= 12)
      && answer >= -100 && answer <= 200
      && task.methods[0]!.steps.every((step) => {
        // Minus w krokach to U+2212 (od 4c), więc liczymy go jak zwykły minus.
        const values = step.text.match(/= [−-]?\d+/g)?.map((part) => Number(part.slice(2).replace('−', '-'))) ?? [];
        return values.every((value) => value >= -100 && value <= 400) && !TRIVIAL_STEP.test(step.text);
      });
  } catch {
    return false;
  }
}
