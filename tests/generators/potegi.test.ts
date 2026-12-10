import { describe, expect, it } from 'vitest';
import { generateTask } from '../../src/generators';

// Niezależne liczenie na BigInt, z zapisu zadania (promptLatex), bez kodu generatorów.
function evaluateLevel1(latex: string): [bigint, bigint] {
  let match = latex.match(/^\\left\(\\frac\{(\d+)\}\{(\d+)\}\\right\)\^\{2\}$/);
  if (match) return [BigInt(match[1]!) ** 2n, BigInt(match[2]!) ** 2n];
  match = latex.match(/^\(−(\d+)\)\^\{(\d+)\}$/);
  if (match) return [(-BigInt(match[1]!)) ** BigInt(match[2]!), 1n];
  match = latex.match(/^−(\d+)\^\{(\d+)\}$/);
  if (match) return [-(BigInt(match[1]!) ** BigInt(match[2]!)), 1n];
  match = latex.match(/^(\d+)\^\{(\d+)\}$/);
  if (match) return [BigInt(match[1]!) ** BigInt(match[2]!), 1n];
  throw new Error(`Nieznana forma: ${latex}`);
}

function evaluatePowers(latex: string): { value: bigint; base: number } {
  const nested = latex.match(/^\((\d+)\^\{(\d+)\}\)\^\{(\d+)\}(?: \\cdot (\d+)\^\{(\d+)\})?$/);
  if (nested) {
    const a = BigInt(nested[1]!);
    let value = (a ** BigInt(nested[2]!)) ** BigInt(nested[3]!);
    if (nested[4]) { expect(nested[4]).toBe(nested[1]); value *= a ** BigInt(nested[5]!); }
    return { value, base: Number(nested[1]) };
  }
  const parts = [...latex.matchAll(/(\d+)\^\{(\d+)\}/g)];
  const ops = [...latex.matchAll(/\\cdot|:/g)].map((item) => item[0]);
  const bases = new Set(parts.map((part) => part[1]));
  expect(bases.size, latex).toBe(1);
  let value = BigInt(parts[0]![1]!) ** BigInt(parts[0]![2]!);
  ops.forEach((operator, index) => {
    const next = BigInt(parts[index + 1]![1]!) ** BigInt(parts[index + 1]![2]!);
    if (operator === ':') { expect(value % next).toBe(0n); value /= next; } else value *= next;
  });
  return { value, base: Number(parts[0]![1]) };
}

const SEEDS = Array.from({ length: 1000 }, (_, index) => index + 1);

describe('generatory potęg', () => {
  it('potegi-1: wynik zgadza się z niezależnym liczeniem, wszystkie 6 form, limity', () => {
    const forms = new Set<string>();
    for (const seed of SEEDS) {
      const task = generateTask('potegi-1', seed);
      expect(generateTask('potegi-1', seed)).toEqual(task);
      const [n, d] = evaluateLevel1(task.promptLatex);
      if (task.answer.kind === 'integer') { expect(d).toBe(1n); expect(BigInt(task.answer.value)).toBe(n); }
      else if (task.answer.kind === 'fraction') { expect(BigInt(task.answer.num) * d).toBe(BigInt(task.answer.den) * n); }
      else throw new Error('Zły rodzaj wyniku');
      forms.add(task.promptLatex.replace(/\d+/g, '#'));
      const exponent = Number(task.promptLatex.match(/\^\{(\d+)\}/)![1]);
      expect(exponent).toBeGreaterThanOrEqual(2);
      expect(exponent).toBeLessThanOrEqual(10);
    }
    expect(forms.size).toBe(4); // a², a³, 2ⁿ mają ten sam zapis; do tego (−a)ⁿ, −aⁿ, (p/q)²
  });

  it.each(['potegi-2', 'potegi-3'])('%s: wynik a^k zgadza się z liczeniem na BigInt, wykładnik 2–24', (type) => {
    const prompts = new Set<string>();
    for (const seed of SEEDS) {
      const task = generateTask(type, seed);
      prompts.add(task.promptLatex);
      expect(task.answer.kind).toBe('power');
      if (task.answer.kind !== 'power' || task.answer.base.kind !== 'integer') throw new Error('Zły wynik');
      const { value, base } = evaluatePowers(task.promptLatex);
      expect(task.answer.base.value).toBe(base);
      expect(BigInt(base) ** BigInt(task.answer.exponent)).toBe(value);
      expect(task.answer.exponent).toBeGreaterThanOrEqual(2);
      expect(task.answer.exponent).toBeLessThanOrEqual(24);
    }
    expect(prompts.size).toBeGreaterThanOrEqual(150);
  });

  it('każdy krok ma obrazek i liczbę w zdaniu, podpowiedź bez LaTeX-a i na liczbach zadania', () => {
    for (const type of ['potegi-1', 'potegi-2', 'potegi-3']) for (const seed of SEEDS) {
      const task = generateTask(type, seed);
      const numbers = task.promptLatex.match(/\d+/g)!;
      expect(task.hint).toBeDefined();
      expect(task.hint).not.toMatch(/[\\{}^]/);
      expect(numbers.some((value) => task.hint!.includes(value)), `${type} #${seed}`).toBe(true);
      for (const method of task.methods) {
        expect(method.steps.at(-1)!.label).toBe('Wynik');
        for (const step of method.steps) {
          expect(step.text, `${type} #${seed} ${step.label}`).toMatch(/\d/);
          expect(step.visual.line.length).toBeGreaterThan(0);
          expect(`${step.label} ${step.text}`).not.toMatch(/[\\{}^]|-\d/);
        }
      }
    }
  });
});
