import { describe, expect, it } from 'vitest';
import type { Answer } from '../../src/lib/answers';
import { generateTask } from '../../src/generators';
import { examples as orderExamples } from '../../src/data/examples/kolejnosc-dzialan';
import { examples as fractionExamples } from '../../src/data/examples/ulamki';

interface Rational { numerator: number; denominator: number }

function reduce(value: Rational): Rational {
  let first = Math.abs(value.numerator), second = Math.abs(value.denominator);
  while (second !== 0) [first, second] = [second, first % second];
  const sign = value.denominator < 0 ? -1 : 1;
  return { numerator: sign * value.numerator / first, denominator: sign * value.denominator / first };
}

function commonDivisor(first: number, second: number): number {
  let a = Math.abs(first), b = Math.abs(second);
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

function parseNumber(token: string): Rational {
  return reduce(parseOperand(token));
}

function parseOperand(token: string): Rational {
  const mixed = token.match(/^(\d+)\\frac\{(\d+)\}\{(\d+)\}$/);
  if (mixed) return { numerator: Number(mixed[1]) * Number(mixed[3]) + Number(mixed[2]), denominator: Number(mixed[3]) };
  const proper = token.match(/^\\frac\{(\d+)\}\{(\d+)\}$/);
  if (proper) return { numerator: Number(proper[1]), denominator: Number(proper[2]) };
  return { numerator: Number(token), denominator: 1 };
}

function evaluate(source: string): Rational {
  const tokens = source.match(/\d+\\frac\{\d+\}\{\d+\}|\\frac\{\d+\}\{\d+\}|\\cdot|\d+|[()+−:{}^·]/g) ?? [];
  let position = 0;
  function atom(): Rational {
    if (tokens[position] === '−') { position++; const value = atom(); return reduce({ numerator: -value.numerator, denominator: value.denominator }); }
    if (tokens[position] === '(') {
      position++;
      const value = sum();
      if (tokens[position++] !== ')') throw new Error(`Brak nawiasu w ${source}`);
      return value;
    }
    while (tokens[position] === '{') position++;
    const token = tokens[position++];
    if (!token) throw new Error(`Brak liczby w ${source}`);
    const value = parseNumber(token);
    while (tokens[position] === '}') position++;
    return value;
  }
  function power(): Rational {
    let value = atom();
    if (tokens[position] === '^') {
      position++;
      while (tokens[position] === '{') position++;
      const exponent = Number(tokens[position++]);
      while (tokens[position] === '}') position++;
      value = reduce({ numerator: value.numerator ** exponent, denominator: value.denominator ** exponent });
    }
    return value;
  }
  function product(): Rational {
    let value = power();
    while (tokens[position] === '·' || tokens[position] === '\\cdot' || tokens[position] === ':') {
      const operator = tokens[position++];
      const right = power();
      value = operator === '·' || operator === '\\cdot'
        ? reduce({ numerator: value.numerator * right.numerator, denominator: value.denominator * right.denominator })
        : reduce({ numerator: value.numerator * right.denominator, denominator: value.denominator * right.numerator });
    }
    return value;
  }
  function sum(): Rational {
    let value = product();
    while (tokens[position] === '+' || tokens[position] === '−') {
      const operator = tokens[position++];
      const right = product();
      value = operator === '+'
        ? reduce({ numerator: value.numerator * right.denominator + right.numerator * value.denominator, denominator: value.denominator * right.denominator })
        : reduce({ numerator: value.numerator * right.denominator - right.numerator * value.denominator, denominator: value.denominator * right.denominator });
    }
    return value;
  }
  const value = sum();
  if (position !== tokens.length) throw new Error(`Nieodczytane tokeny w ${source}: ${tokens.slice(position).join(' ')}`);
  return value;
}

function operands(source: string): Rational[] {
  const matches = source.match(/\d+\\frac\{\d+\}\{\d+\}|\\frac\{\d+\}\{\d+\}/g) ?? [];
  return matches.map(parseOperand);
}

function answerValue(answer: Answer): Rational {
  if (answer.kind === 'integer') return { numerator: answer.value!, denominator: 1 };
  if (answer.kind === 'fraction') return { numerator: answer.num!, denominator: answer.den! };
  if (answer.kind === 'mixed') return { numerator: answer.whole! * answer.den! + answer.num!, denominator: answer.den! };
  throw new Error(`Nieoczekiwany typ odpowiedzi: ${answer.kind}`);
}

function visualLatex(nodes: import('../../src/generators/visual').VNode[]): string {
  return nodes.map((node) => {
    if (node.k === 'int') return String(node.v);
    if (node.k === 'frac') return `\\frac{${node.n}}{${node.d}}`;
    if (node.k === 'mixed') return `${node.w}\\frac{${node.n}}{${node.d}}`;
    if (node.k === 'op') return node.v === '·' ? '\\cdot' : node.v;
    if (node.k === 'paren') return node.v;
    if (node.k === 'neg') return `−(${visualLatex(node.body)})`;
    if (node.k === 'pow') return `(${visualLatex(node.base)})^${node.exp}`;
    if (node.k === 'box') return visualLatex(node.body);
    const left = `\\frac{${node.left.n}}{${node.left.d}}`;
    const right = `\\frac{${node.right.n}}{${node.right.d}}`;
    return `${left}\\cdot${right}`;
  }).join(' ');
}

function inspectNodes(nodes: import('../../src/generators/visual').VNode[], visit: (node: import('../../src/generators/visual').VNode) => void): void {
  for (const node of nodes) {
    visit(node);
    if (node.k === 'box') { inspectNodes(node.body, visit); inspectNodes(node.result, visit); }
    if (node.k === 'pow') inspectNodes(node.base, visit);
    if (node.k === 'neg') inspectNodes(node.body, visit);
  }
}

function commonMultiple(first: number, second: number): number {
  return first / commonDivisor(first, second) * second;
}

describe('generatory ułamków', () => {
  it('przykłady z mockupów używają poprawnych linii StepVisual', () => {
    expect(Object.keys(orderExamples)).toEqual(['Prosty', 'Trudny', 'Trudny, szybciej']);
    expect(Object.keys(fractionExamples)).toEqual(['Ten sam mianownik', 'Różne mianowniki', 'Mnożenie', 'Dzielenie', 'Liczby mieszane', 'Długie działanie']);
    for (const examples of [orderExamples, fractionExamples]) {
      for (const [title, steps] of Object.entries(examples)) {
        const answer = evaluate(visualLatex(steps.at(-1)!.visual.line));
        let currentNww: number | undefined;
        for (const step of steps) {
        const statedNww = step.say.match(/NWW\(\d+,\s*\d+\)\s*=\s*(\d+)/)?.[1];
        currentNww = step.visual.list?.lcm ?? (statedNww ? Number(statedNww) : currentNww);
          expect(step.visual.line.length, title).toBeGreaterThan(0);
          let visualValue: Rational;
          try { visualValue = evaluate(visualLatex(step.visual.line)); }
          catch (error) { throw new Error(`${title}: ${step.say} [${visualLatex(step.visual.line)}] ${JSON.stringify(step.visual.line)}`, { cause: error }); }
          expect(visualValue, `${title}: ${step.say}`).toEqual(answer);
          for (const node of step.visual.line) {
            if (node.k === 'box') {
              expect(evaluate(visualLatex(node.body))).toEqual(evaluate(visualLatex(node.result)));
            }
          }
          inspectNodes(step.visual.line, (node) => {
            if (node.k === 'frac' && node.mul) {
              expect(currentNww, `${title} stage ${step.visual.stage}: ${step.say}`).toBeDefined();
              expect(node.mul).toBe(currentNww! / node.d);
            }
            if (node.k !== 'cross') return;
            const first = commonDivisor(node.left.n, node.right.d);
            const second = commonDivisor(node.right.n, node.left.d);
            expect(node.a?.by ?? 1).toBe(first);
            expect(node.b?.by ?? 1).toBe(second);
            expect(node.a?.top).toBe(first > 1 ? node.left.n / first : undefined);
            expect(node.a?.bottom).toBe(first > 1 ? node.right.d / first : undefined);
            expect(node.b?.top).toBe(second > 1 ? node.right.n / second : undefined);
            expect(node.b?.bottom).toBe(second > 1 ? node.left.d / second : undefined);
          });
          if (step.visual.list) {
            const list = step.visual.list;
            const divisor = commonDivisor(list.d1, list.d2);
            expect(list.lcm).toBe(list.d1 / divisor * list.d2);
            expect(list.m1.every((multiple) => multiple % list.d1 === 0)).toBe(true);
            expect(list.m2.every((multiple) => multiple % list.d2 === 0)).toBe(true);
            expect(list.m1.at(-1)).toBe(list.lcm);
            expect(list.m2.at(-1)).toBe(list.lcm);
          }
        }
      }
    }
  });

  it.each(['ulamki-1', 'ulamki-2', 'ulamki-3'])('sprawdza 1000 ziaren niezależnym liczeniem dla %s', (type) => {
    const seenForms = new Set<string>();
    let sawPower = false;
    for (let seed = 1; seed <= 1000; seed++) {
      const task = generateTask(type, seed);
      const expected = answerValue(task.answer);
      expect(generateTask(type, seed)).toEqual(task);
      expect(evaluate(task.promptLatex)).toEqual(expected);
      expect(expected.denominator).toBeGreaterThan(0);
      expect(reduce(expected)).toEqual(expected);
      if (task.answer.kind === 'fraction') {
        expect(task.answer.num).toBeGreaterThan(0);
        expect(task.answer.num).toBeLessThan(task.answer.den);
        expect(commonDivisor(task.answer.num, task.answer.den)).toBe(1);
      }
      if (task.answer.kind === 'mixed') {
        expect(task.answer.num).toBeGreaterThan(0);
        expect(task.answer.num).toBeLessThan(task.answer.den);
        expect(commonDivisor(task.answer.num, task.answer.den)).toBe(1);
      }
      expect(task.methods.length).toBeGreaterThanOrEqual(1);
      if (task.hint) {
        expect(task.hint).not.toMatch(/[\\{}^]/);
        const promptNumbers = task.promptLatex.match(/\d+/g) ?? [];
        expect(task.hint).not.toBe('Mianowników nie dodawaj. Mianownik mówi, na ile części dzielisz całość. Te części się nie zmieniają.');
        if (type === 'ulamki-1' && task.promptLatex.includes('\\cdot')) expect(task.hint).toContain('mnożeniu');
        else expect(promptNumbers.some((number) => task.hint!.includes(number))).toBe(true);
      }
      for (const method of task.methods) {
        const nww = method.steps.map((step) => step.visual?.list).find(Boolean);
        for (const step of method.steps) {
          const currentNww = step.visual?.list ?? nww;
          expect(step.text).toMatch(/\d/);
          for (const forbidden of ['Wykonaj to działanie', 'Pomnóż liczniki przez siebie', 'Wykonaj działanie na licznikach', 'przez mianownik drugiego', 'tę samą liczbę', 'NWW równemu']) {
            expect(step.text.toLocaleLowerCase('pl')).not.toContain(forbidden.toLocaleLowerCase('pl'));
          }
          expect(step.text.toLocaleLowerCase('pl')).not.toMatch(/mnożysz przez 1(?!\d)/);
          expect(step.latex).toBeDefined();
          expect(evaluate(step.latex!)).toEqual(expected);
          expect(step.text).not.toContain('tę samą liczbę');
          expect(step.text).not.toContain('NWW równemu');
          expect(step.latex).not.toContain('\\frac{1}{1}');
          expect(step.visual).toBeDefined();
          const serializedVisual = visualLatex(step.visual!.line);
          try { expect(evaluate(serializedVisual)).toEqual(expected); }
          catch (error) { throw new Error(`${type} ${seed} ${task.promptLatex} ${method.name}: ${step.label} [${serializedVisual}]`, { cause: error }); }
          inspectNodes(step.visual!.line, (node) => {
            if (node.k === 'frac' || node.k === 'mixed') {
              expect(node.d, `${type} ${seed} ${task.promptLatex} ${method.name}: denominator ${node.d}`).toBeLessThanOrEqual(36);
              expect(node.n, `${type} ${seed} ${task.promptLatex} ${method.name}: numerator ${node.n}`).toBeLessThanOrEqual(200);
            }
            if (node.k === 'frac' && node.mul) {
              if (currentNww) expect(node.mul).toBe(currentNww.lcm / node.d);
              else {
                const sourceFractions = operands(task.promptLatex);
                const expectedMultiplier = method.name.includes('iloczyn mianowników')
                  ? sourceFractions.find((value) => value.denominator !== node.d)?.denominator
                  : undefined;
                expect(expectedMultiplier).toBeDefined();
                expect(node.mul).toBe(expectedMultiplier);
              }
              expect(node.mul).toBeGreaterThan(1);
            }
            if (node.k === 'cross') {
              const a = commonDivisor(node.left.n, node.right.d);
              const b = commonDivisor(node.right.n, node.left.d);
              expect(node.a?.by ?? 1).toBe(a);
              expect(node.b?.by ?? 1).toBe(b);
              expect(node.a).toEqual(a > 1 ? { by: a, top: node.left.n / a, bottom: node.right.d / a } : null);
              expect(node.b).toEqual(b > 1 ? { by: b, top: node.right.n / b, bottom: node.left.d / b } : null);
            }
          });
          if (step.visual!.list) {
            const list = step.visual!.list!;
            const expectedNww = commonMultiple(list.d1, list.d2);
            expect(list.lcm).toBe(expectedNww);
            for (const [divisor, multiples] of [[list.d1, list.m1], [list.d2, list.m2]] as const) {
              const expectedMultiples = Array.from({ length: Math.floor(expectedNww / divisor) }, (_, index) => (index + 1) * divisor);
              const shown = expectedMultiples.length > 10 ? [...expectedMultiples.slice(0, 4), expectedNww] : expectedMultiples;
              expect(multiples).toEqual(shown);
            }
          }
          for (const node of step.visual!.line) {
            if (node.k === 'box') expect(evaluate(visualLatex(node.body))).toEqual(evaluate(visualLatex(node.result)));
          }
        }
        if (task.answer.kind === 'integer') {
          expect(method.steps.at(-1)?.latex).not.toContain('\\frac{1}{1}');
          if (method.steps.at(-1)?.label === 'Zapisz wynik całkowity.') {
            expect(method.steps.at(-1)?.text).toMatch(/\d+\/\d+ = \d+\./);
          }
        }
      }

      const fractions = operands(task.promptLatex);
      if (type === 'ulamki-1') {
        expect(fractions).toHaveLength(2);
        if (task.promptLatex.includes('\\cdot')) {
          expect(task.promptLatex).not.toContain(':');
          for (const operand of fractions) {
            expect(operand.denominator).toBeGreaterThanOrEqual(2);
            expect(operand.denominator).toBeLessThanOrEqual(6);
            expect(operand.numerator).toBeLessThanOrEqual(5);
            expect(reduce(operand)).toEqual(operand);
          }
          seenForms.add('multiply');
        } else {
          expect(fractions[0].denominator).toBe(fractions[1].denominator);
          expect(fractions[0].denominator).toBeGreaterThanOrEqual(2);
          expect(fractions[0].denominator).toBeLessThanOrEqual(12);
          if (task.promptLatex.includes('−')) expect(expected.numerator).toBeGreaterThan(0);
          seenForms.add(task.promptLatex.includes('+') ? 'plus' : 'minus');
          if (task.answer.kind === 'fraction') expect(task.answer.num).toBeLessThan(task.answer.den);
        }
      } else if (type === 'ulamki-2') {
        const hasMixed = /\d+\\frac/.test(task.promptLatex);
        const isDivision = task.promptLatex.includes(':');
        const isLong = hasMixed && fractions.length === 3;
        expect(fractions).toHaveLength(isLong ? 3 : 2);
        if (!hasMixed && !isDivision) expect(fractions[0].denominator).not.toBe(fractions[1].denominator);
        for (const operand of fractions) {
          expect(operand.denominator).toBeGreaterThanOrEqual(2);
          expect(operand.denominator).toBeLessThanOrEqual(12);
          const proper = operand.numerator % operand.denominator;
          const whole = Math.floor(operand.numerator / operand.denominator);
          expect(whole).toBeLessThanOrEqual(hasMixed ? 3 : 0);
          expect(proper).toBeLessThan(operand.denominator);
          expect(commonDivisor(proper || operand.numerator, operand.denominator)).toBe(1);
        }
        if (task.promptLatex.includes('−')) expect(expected.numerator).toBeGreaterThan(0);
        if (!hasMixed && !isDivision) {
          const a = fractions[0].denominator, b = fractions[1].denominator;
          let x = a, y = b;
          while (y !== 0) [x, y] = [y, x % y];
          const common = a / x * b;
          const nwwStep = task.methods[0].steps.find((step) => step.label === 'Znajdź wspólny mianownik.');
          const expansion = task.methods[0].steps.find((step) => step.label === 'Rozszerz oba ułamki.');
          expect(nwwStep?.text).toContain(`NWW(${a}, ${b}) = ${common}`);
          if (common / a > 1) expect(expansion?.text).toContain(`${common} : ${a} = ${common / a}`);
          else expect(expansion?.text).toContain(`Pierwszy ułamek ma już mianownik ${common}, zostaje bez zmian.`);
          if (common / b > 1) expect(expansion?.text).toContain(`${common} : ${b} = ${common / b}`);
          else expect(expansion?.text).toContain(`Drugi ułamek ma już mianownik ${common}, zostaje bez zmian.`);
          expect(task.methods).toHaveLength(common !== a * b ? 2 : 1);
          seenForms.add(task.promptLatex.includes('+') ? 'plus' : 'minus');
        } else if (isDivision) seenForms.add('division');
        else seenForms.add(isLong ? 'mixed-long' : 'mixed-multiply');
      } else {
        expect(fractions.length).toBeGreaterThanOrEqual(3);
        for (const operand of fractions) {
          const proper = operand.numerator % operand.denominator;
          expect(operand.denominator).toBeGreaterThanOrEqual(2);
          expect(operand.denominator).toBeLessThanOrEqual(12);
          expect(commonDivisor(proper || operand.numerator, operand.denominator)).toBe(1);
        }
        const powerBase = task.promptLatex.match(/\(\\frac\{(\d+)\}\{(\d+)\}\)\^\{2\}/);
        if (powerBase) {
          sawPower = true;
          expect(Number(powerBase[1])).toBeGreaterThanOrEqual(1);
          expect(Number(powerBase[1])).toBeLessThanOrEqual(4);
          expect(Number(powerBase[2])).toBeGreaterThanOrEqual(2);
          expect(Number(powerBase[2])).toBeLessThanOrEqual(5);
        }
        expect(task.methods).toHaveLength(1);
        const form = task.promptLatex.startsWith('(') && task.promptLatex.includes('\\cdot') ? 'power-product-long'
          : task.promptLatex.startsWith('(') && task.promptLatex.includes(':') ? 'power-division'
            : task.promptLatex.includes(':') ? 'mixed-division-power' : 'product-long';
        seenForms.add(form);
      }
    }
    if (type === 'ulamki-1') expect(seenForms).toEqual(new Set(['plus', 'minus', 'multiply']));
    if (type === 'ulamki-2') expect(seenForms).toEqual(new Set(['plus', 'minus', 'division', 'mixed-multiply', 'mixed-long']));
    if (type === 'ulamki-3') expect(seenForms).toEqual(new Set(['power-product-long', 'power-division', 'mixed-division-power', 'product-long']));
    if (type === 'ulamki-3') expect(sawPower).toBe(true);
  });
});
