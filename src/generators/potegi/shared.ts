import type { Method, Step, Task } from '../index';
import type { Answer } from '../../lib/answers';
import type { Op, StepVisual, VNode } from '../visual';

// Stopnie ścieżki potęg (src/data/paths.ts): 1 potęga potęgi, 2 mnożenie i dzielenie potęg, 3 wartość potęgi.
export const int = (v: number): VNode => (v < 0 ? { k: 'neg', body: [{ k: 'int', v: -v }] } : { k: 'int', v });
export const op = (v: Op): VNode => ({ k: 'op', v });
export const pow = (base: VNode[], exp: number): VNode => ({ k: 'pow', base, exp });
export const box = (body: VNode[], result: VNode[]): VNode => ({ k: 'box', body, result });
export const paren = (body: VNode[]): VNode[] => [{ k: 'paren', v: '(' }, ...body, { k: 'paren', v: ')' }];

/** a · a · … · a (count razy); ujemna podstawa w nawiasie. */
export function times(a: number, count: number): VNode[] {
  const factor = a < 0 ? paren([int(a)]) : [int(a)];
  return Array.from({ length: count }, (_, index) => (index === 0 ? factor : [op('·'), ...factor])).flat();
}

/** Zapis liczby w zdaniu: −3 na początku, (−3) w środku działania. */
export function num(value: number, inner = false): string {
  if (value >= 0) return String(value);
  return inner ? `(−${-value})` : `−${-value}`;
}

const SUP: Record<string, string> = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export const sup = (n: number): string => String(n).split('').map((digit) => SUP[digit]).join('');

const COUNT_WORDS = ['zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć', 'dziesięć'];
export const countWord = (n: number): string => COUNT_WORDS[n] ?? String(n);

/** „2 czynniki”, „5 czynników” (W2 z review: „dwa razy 7” myli się z 7 · 2). */
export const factors = (n: number): string => `${n} ${n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'czynniki' : 'czynników'}`;

/** Zapis rozpisanej potęgi w zdaniu: „7 · 7 · 7”. */
export const timesText = (a: number, n: number): string => Array.from({ length: n }, () => num(a, true)).join(' · ');

export function step(label: string, text: string, line: VNode[], stage: number): Step {
  const visual: StepVisual = { line, stage };
  return { label, text, visual };
}

export function resultStep(text: string, line: VNode[]): Step {
  return { label: 'Wynik', text, visual: { line, stage: 99 } };
}

export function powerAnswer(base: number, exponent: number): Answer {
  return { kind: 'power', base: { kind: 'integer', value: base }, exponent };
}

export function makeTask(type: string, seed: number, promptLatex: string, answer: Answer, methods: Method[], hint?: string): Task {
  return { type, seed, promptText: 'Oblicz.', promptLatex, answer, methods, ...(hint ? { hint } : {}) };
}
