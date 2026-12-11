import { describe, expect, it } from 'vitest';
import { generateTask } from '../../src/generators';
import type { VNode } from '../../src/generators/visual';

function visualExpression(nodes: VNode[]): string {
  return nodes.map((node) => {
    if (node.k === 'int') return String(node.v);
    if (node.k === 'op') return node.v;
    if (node.k === 'paren') return node.v;
    if (node.k === 'neg') return `−(${visualExpression(node.body)})`;
    if (node.k === 'pow') return `(${visualExpression(node.base)})^${node.exp}`;
    if (node.k === 'box') return visualExpression(node.body);
    throw new Error(`Nieoczekiwany węzeł w wyrażeniu całkowitym: ${node.k}`);
  }).join(' ');
}

function evaluate(expression: string): number {
  const tokens = expression.match(/\\cdot|\d+|[()+−·:/^-]/g) ?? [];
  let position = 0;
  function atom(): number {
    if (tokens[position] === '−' || tokens[position] === '-') { position++; return -atom(); }
    if (tokens[position] === '(') {
      position++;
      const value = sum();
      if (tokens[position++] !== ')') throw new Error('Brak nawiasu zamykającego');
      return value;
    }
    const value = Number(tokens[position++]);
    if (!Number.isFinite(value)) throw new Error('Niepoprawna liczba');
    return value;
  }
  function power(): number {
    if (tokens[position] === '−' || tokens[position] === '-') { position++; return -power(); }
    const value = atom();
    if (tokens[position] === '^') { position++; return value ** Number(tokens[position++]); }
    return value;
  }
  function product(): number {
    let value = power();
    while (tokens[position] === '·' || tokens[position] === '\\cdot' || tokens[position] === ':' || tokens[position] === '/') {
      const operator = tokens[position++];
      const right = power();
      if (operator !== '·' && operator !== '\\cdot' && value % right !== 0) throw new Error(`Dzielenie z resztą w ${expression}`);
      value = operator === '·' || operator === '\\cdot' ? value * right : value / right;
    }
    return value;
  }
  function sum(): number {
    let value = product();
    while (tokens[position] === '+' || tokens[position] === '−') {
      const operator = tokens[position++];
      const right = product();
      value = operator === '+' ? value + right : value - right;
    }
    return value;
  }
  const result = sum();
  if (position !== tokens.length) throw new Error(`Nieodczytane tokeny w ${expression}`);
  return result;
}

describe('generatory kolejności działań', () => {
  it.each(['kolejnosc-1', 'kolejnosc-2', 'kolejnosc-3'])('sprawdza 1000 ziaren niezależnym ewaluatorem dla %s', (type) => {
    let fastMethodCount = 0;
    for (let seed = 1; seed <= 1000; seed++) {
      const task = generateTask(type, seed);
      expect(task.type).toBe(type);
      expect(generateTask(type, seed)).toEqual(task);
      expect(task.promptLatex).not.toContain('·');
      if (task.hint) {
        const promptNumbers = task.promptLatex.match(/\d+/g) ?? [];
        expect(promptNumbers.some((number) => task.hint!.includes(number))).toBe(true);
      }
      expect(task.methods.flatMap((method) => method.steps).every((step) => !step.latex?.includes('·'))).toBe(true);
      const multiplyThenDivide = task.promptLatex.match(/^(\d+) \\cdot\s+(\d+) : (\d+)$/);
      if (type === 'kolejnosc-2' && multiplyThenDivide) {
        expect(Number(multiplyThenDivide[1])).toBeGreaterThanOrEqual(2);
        expect(Number(multiplyThenDivide[1])).toBeLessThanOrEqual(20);
        expect(Number(multiplyThenDivide[2])).toBeGreaterThanOrEqual(2);
        expect(Number(multiplyThenDivide[2])).toBeLessThanOrEqual(20);
        expect(Number(multiplyThenDivide[3])).toBeGreaterThanOrEqual(2);
        expect(Number(multiplyThenDivide[3])).toBeLessThanOrEqual(20);
      }
      expect(evaluate(task.promptLatex), `${seed}: ${task.promptLatex}`).toBe(task.answer.kind === 'integer' ? task.answer.value : NaN);
      for (const step of task.methods.flatMap((method) => method.steps)) {
        expect(step.latex, `${seed}: ${step.label}`).toBeDefined();
        expect(evaluate(step.latex!), `${seed}: ${step.latex}`).toBe(task.answer.kind === 'integer' ? task.answer.value : NaN);
        expect(step.visual).toBeDefined();
        expect(evaluate(visualExpression(step.visual!.line)), `${seed}: visual`).toBe(task.answer.kind === 'integer' ? task.answer.value : NaN);
        for (const node of step.visual!.line) {
          if (node.k === 'box') expect(evaluate(visualExpression(node.body))).toBe(evaluate(visualExpression(node.result)));
        }
      }
      const literals = task.promptLatex.match(/\d+/g)?.map(Number) ?? [];
      expect(Math.max(...literals)).toBeLessThanOrEqual(type === 'kolejnosc-3' ? 12 : 100);
      const answer = task.answer.kind === 'integer' ? task.answer.value : NaN;
      if (type === 'kolejnosc-1') expect(answer).toBeGreaterThanOrEqual(0);
      if (type === 'kolejnosc-2') expect(answer).toBeGreaterThanOrEqual(0);
      if (type === 'kolejnosc-2') expect(answer).toBeLessThanOrEqual(200);
      if (type === 'kolejnosc-3') expect(answer).toBeGreaterThanOrEqual(-100);
      if (type === 'kolejnosc-3') expect(answer).toBeLessThanOrEqual(200);
      expect(task.methods.length).toBeLessThanOrEqual(type === 'kolejnosc-1' ? 1 : 2);
      if (task.methods[1]) expect(task.methods[1].name).toBe('Kilka części naraz');
      if (task.methods[1]) {
        fastMethodCount++;
        expect(task.methods[1].steps.length).toBeLessThan(task.methods[0].steps.length);
        expect(task.methods[1].steps.some((step) => (step.visual?.line.filter((node) => node.k === 'box').length ?? 0) > 1)).toBe(true);
      }
      expect(task.methods[0].steps.length).toBeGreaterThan(0);
    }
    if (type === 'kolejnosc-3') expect(fastMethodCount).toBeGreaterThan(0);
  });
});
