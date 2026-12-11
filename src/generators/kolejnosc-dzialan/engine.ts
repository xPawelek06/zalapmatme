import type { Method, Step, Task } from '../index';
import type { Op, StepVisual, VNode } from '../visual';

type Expression = number | { kind: 'binary'; op: '+' | '−' | '·' | ':'; left: Expression; right: Expression }
  | { kind: 'paren'; body: Expression }
  | { kind: 'power'; base: Expression; exponent: number }
  | { kind: 'negative'; body: Expression };
type Path = Array<'left' | 'right' | 'body' | 'base'>;
interface Target { path: Path; node: Expression; stage: number }

class Parser {
  private readonly tokens: string[];
  private position = 0;

  constructor(source: string) {
    this.tokens = source.match(/\d+|[{}()+−·:/^]/g) ?? [];
  }

  parse(): Expression {
    const result = this.sum();
    if (this.position !== this.tokens.length) throw new Error(`Nie można odczytać: ${this.tokens.slice(this.position).join('')}`);
    return result;
  }

  private sum(): Expression {
    let node = this.product();
    while (this.peek() === '+' || this.peek() === '−') node = this.binary(this.take() as '+' | '−', node, this.product());
    return node;
  }

  private product(): Expression {
    let node = this.factor();
    while (this.peek() === '·' || this.peek() === ':' || this.peek() === '/') {
      const operator = this.take();
      node = this.binary(operator === '·' ? '·' : ':', node, this.factor());
    }
    return node;
  }

  private factor(): Expression {
    if (this.peek() === '−') { this.take(); return { kind: 'negative', body: this.factor() }; }
    let base = this.atom();
    if (this.peek() === '^') {
      this.take();
      if (this.peek() === '{') this.take();
      const exponent = Number(this.take());
      if (this.peek() === '}') this.take();
      base = { kind: 'power', base, exponent };
    }
    return base;
  }

  private atom(): Expression {
    if (this.peek() === '(') {
      this.take();
      const body = this.sum();
      if (this.take() !== ')') throw new Error('Nawias nie został zamknięty.');
      return { kind: 'paren', body };
    }
    const value = Number(this.take());
    if (!Number.isInteger(value)) throw new Error('Oczekiwano liczby całkowitej.');
    return value;
  }

  private binary(op: '+' | '−' | '·' | ':', left: Expression, right: Expression): Expression {
    return { kind: 'binary', op, left, right };
  }

  private peek(): string | undefined { return this.tokens[this.position]; }
  private take(): string { return this.tokens[this.position++] ?? ''; }
}

// Liczby ujemne: na początku „−3”, w środku działania „(−3)”, zawsze ze znakiem U+2212.
function num(value: number, inner = false): string {
  if (value >= 0) return String(value);
  return inner ? `(−${Math.abs(value)})` : `−${Math.abs(value)}`;
}

function intNodes(value: number, inner: boolean): VNode[] {
  if (value >= 0) return [{ k: 'int', v: value }];
  const neg: VNode = { k: 'neg', body: [{ k: 'int', v: Math.abs(value) }] };
  return inner ? [{ k: 'paren', v: '(' }, neg, { k: 'paren', v: ')' }] : [neg];
}

function valueOf(expression: Expression): number {
  if (typeof expression === 'number') return expression;
  if (expression.kind === 'paren') return valueOf(expression.body);
  if (expression.kind === 'negative') return -valueOf(expression.body);
  if (expression.kind === 'power') return valueOf(expression.base) ** expression.exponent;
  const left = valueOf(expression.left), right = valueOf(expression.right);
  if (expression.op === '+') return left + right;
  if (expression.op === '−') return left - right;
  if (expression.op === '·') return left * right;
  if (right === 0 || left % right !== 0) throw new Error('Dzielenie nie jest całkowite.');
  return left / right;
}

function nextTarget(expression: Expression): Target | null {
  const parenthesis = findParenthesisTarget(expression, []);
  if (parenthesis) return parenthesis;
  const power = findPowerTarget(expression, []);
  if (power) return power;
  const product = findProductTarget(expression, []);
  if (product) return product;
  return findSumTarget(expression, []);
}

function findParenthesisTarget(expression: Expression, path: Path): Target | null {
  if (typeof expression === 'number') return null;
  if (expression.kind === 'paren') {
    const inner = findParenthesisTarget(expression.body, [...path, 'body']);
    if (inner) return inner;
    const operation = firstOperation(expression.body, [...path, 'body']);
    return operation ? { ...operation, stage: 1 } : null;
  }
  if (expression.kind === 'binary') return findParenthesisTarget(expression.left, [...path, 'left']) ?? findParenthesisTarget(expression.right, [...path, 'right']);
  if (expression.kind === 'power') return findParenthesisTarget(expression.base, [...path, 'base']);
  return findParenthesisTarget(expression.body, [...path, 'body']);
}

function firstOperation(expression: Expression, path: Path): Target | null {
  const powers = findPowerTarget(expression, path);
  if (powers) return powers;
  const product = findProductTarget(expression, path);
  return product ?? findSumTarget(expression, path);
}

function findPowerTarget(expression: Expression, path: Path): Target | null {
  if (typeof expression === 'number') return null;
  if (expression.kind === 'power') {
    const nested = findPowerTarget(expression.base, [...path, 'base']);
    return nested ?? { path, node: expression, stage: 2 };
  }
  if (expression.kind === 'binary') return findPowerTarget(expression.left, [...path, 'left']) ?? findPowerTarget(expression.right, [...path, 'right']);
  return findPowerTarget(expression.body, [...path, 'body']);
}

function findProductTarget(expression: Expression, path: Path): Target | null {
  if (typeof expression === 'number') return null;
  if (expression.kind === 'binary') {
    const left = findProductTarget(expression.left, [...path, 'left']);
    if (left) return left;
    const right = findProductTarget(expression.right, [...path, 'right']);
    if (right) return right;
    return (expression.op === '·' || expression.op === ':') && typeof expression.left === 'number' && typeof expression.right === 'number'
      ? { path, node: expression, stage: 3 } : null;
  }
  if (expression.kind === 'paren') return findProductTarget(expression.body, [...path, 'body']);
  if (expression.kind === 'power') return findProductTarget(expression.base, [...path, 'base']);
  return findProductTarget(expression.body, [...path, 'body']);
}

function findSumTarget(expression: Expression, path: Path): Target | null {
  if (typeof expression === 'number') return null;
  if (expression.kind === 'binary') {
    const left = findSumTarget(expression.left, [...path, 'left']);
    if (left) return left;
    const right = findSumTarget(expression.right, [...path, 'right']);
    if (right) return right;
    return (expression.op === '+' || expression.op === '−') && typeof expression.left === 'number' && typeof expression.right === 'number'
      ? { path, node: expression, stage: 4 } : null;
  }
  if (expression.kind === 'paren') return findSumTarget(expression.body, [...path, 'body']);
  if (expression.kind === 'power') return findSumTarget(expression.base, [...path, 'base']);
  return findSumTarget(expression.body, [...path, 'body']);
}

function atPath(expression: Expression, path: Path): Expression {
  if (!path.length) return expression;
  const [part, ...rest] = path;
  if (typeof expression === 'number') return expression;
  if (part === 'left' || part === 'right') {
    if (expression.kind !== 'binary') return expression;
    return atPath(expression[part], rest);
  }
  if (part === 'base' && expression.kind === 'power') return atPath(expression.base, rest);
  if (part === 'body' && (expression.kind === 'paren' || expression.kind === 'negative')) return atPath(expression.body, rest);
  return expression;
}

function replaceAt(expression: Expression, path: Path, replacement: Expression): Expression {
  if (!path.length) return replacement;
  const [part, ...rest] = path;
  if (typeof expression === 'number') return expression;
  if (expression.kind === 'binary' && (part === 'left' || part === 'right')) {
    const updated = { ...expression, [part]: replaceAt(expression[part], rest, replacement) };
    return typeof updated.left === 'number' && typeof updated.right === 'number' ? updated : updated;
  }
  if (expression.kind === 'power' && part === 'base') return { ...expression, base: replaceAt(expression.base, rest, replacement) };
  if ((expression.kind === 'paren' || expression.kind === 'negative') && part === 'body') {
    const body = replaceAt(expression.body, rest, replacement);
    if (typeof body === 'number') return expression.kind === 'paren' ? body : -body;
    return { ...expression, body };
  }
  return expression;
}

function toVisual(expression: Expression, target: Target | null, path: Path = [], inner = false): VNode[] {
  if (typeof expression === 'number') return intNodes(expression, inner);
  if (expression.kind === 'paren') return [{ k: 'paren', v: '(' }, ...toVisual(expression.body, target, [...path, 'body']), { k: 'paren', v: ')' }];
  if (expression.kind === 'negative') return [{ k: 'neg', body: toVisual(expression.body, target, [...path, 'body']) }];
  if (expression.kind === 'power') {
    const base = toVisual(expression.base, target, [...path, 'base']);
    if (typeof expression.base === 'number' && expression.base < 0) base.splice(0, base.length, { k: 'neg', body: [{ k: 'int', v: Math.abs(expression.base) }] });
    const power: VNode = { k: 'pow', base, exp: expression.exponent };
    if (target && pathEquals(path, target.path)) return [{ k: 'box', body: [power], result: intNodes(valueOf(expression), false) }];
    return [power];
  }
  if (expression.kind === 'binary') {
    const body = [...toVisual(expression.left, target, [...path, 'left'], inner), { k: 'op' as const, v: expression.op as Op }, ...toVisual(expression.right, target, [...path, 'right'], true)];
    if (target && pathEquals(path, target.path)) return [{ k: 'box', body, result: intNodes(valueOf(expression), false) }];
    return body;
  }
  return [];
}

function pathEquals(first: Path, second: Path): boolean {
  return first.length === second.length && first.every((part, index) => part === second[index]);
}

function toLatex(expression: Expression): string {
  if (typeof expression === 'number') return expression < 0 ? `−${Math.abs(expression)}` : String(expression);
  if (expression.kind === 'paren') return `(${toLatex(expression.body)})`;
  if (expression.kind === 'negative') return `−${toLatex(expression.body)}`;
  if (expression.kind === 'power') {
    const base = toLatex(expression.base);
    const negativeBase = (typeof expression.base === 'number' && expression.base < 0) || (typeof expression.base === 'object' && expression.base.kind === 'negative');
    return `${negativeBase ? `(${base})` : base}^{${expression.exponent}}`;
  }
  const right = typeof expression.right === 'number' && expression.right < 0 ? `(${toLatex(expression.right)})` : toLatex(expression.right);
  return `${toLatex(expression.left)} ${expression.op === '·' ? '\\cdot' : expression.op} ${right}`;
}

function describe(target: Target, expression: Expression): { label: string; text: string; short: string } {
  const selected = atPath(expression, target.path);
  if (typeof selected === 'object' && selected.kind === 'binary') {
    const left = valueOf(selected.left), right = valueOf(selected.right), result = valueOf(selected);
    const operator = selected.op === '·' ? '·' : selected.op;
    return {
      label: target.stage === 1 ? 'Stopień 1, nawias.' : target.stage === 2 ? 'Stopień 2, potęga.' : `Stopień ${target.stage}, od lewej.`,
      text: target.stage === 1
        ? `W nawiasie oblicz ${num(left)} ${operator} ${num(right, true)} = ${num(result)}.`
        : `Pierwsze od lewej jest ${selected.op === ':' ? 'dzielenie' : selected.op === '·' ? 'mnożenie' : selected.op === '+' ? 'dodawanie' : 'odejmowanie'}: ${num(left)} ${operator} ${num(right, true)} = ${num(result)}.`,
      short: `${num(left)} ${operator} ${num(right, true)} = ${num(result)}`,
    };
  }
  if (typeof selected === 'object' && selected.kind === 'power') {
    const base = valueOf(selected.base), result = valueOf(selected);
    const shownBase = num(base, true);
    return { label: 'Stopień 2, potęga.', text: `${shownBase}² = ${shownBase} · ${shownBase} = ${result}.`, short: `${shownBase}² = ${result}` };
  }
  throw new Error('Nie można opisać kroku.');
}

function makeStep(expression: Expression, targets: Target[], stage: number): Step {
  const text = targets.length > 1
    ? `Te części nie zależą od siebie, więc liczysz je naraz: ${targets.map((target) => describe(target, expression).short).join(' oraz ')}.`
    : describe(targets[0]!, expression).text;
  const howMany = ['', 'jedno', 'dwa', 'trzy', 'cztery'][targets.length] ?? String(targets.length);
  const label = targets.length > 1 ? `Stopień ${stage}, ${howMany} ${stage === 1 ? 'nawiasy' : stage === 2 ? 'potęgi' : 'działania'} naraz.` : describe(targets[0]!, expression).label;
  const visual: StepVisual = { line: toVisual(expression, targets.length === 1 ? targets[0]! : null), stage };
  if (targets.length > 1) visual.line = toVisualWithTargets(expression, targets);
  return { label, text, latex: toLatex(applyTargets(expression, targets)), visual };
}

function toVisualWithTargets(expression: Expression, targets: Target[], path: Path = []): VNode[] {
  const target = targets.find((item) => pathEquals(path, item.path));
  if (target) return toVisual(expression, target, path, path.at(-1) === 'right');
  if (typeof expression === 'number') return intNodes(expression, path.at(-1) === 'right');
  if (expression.kind === 'paren') return [{ k: 'paren', v: '(' }, ...toVisualWithTargets(expression.body, targets, [...path, 'body']), { k: 'paren', v: ')' }];
  if (expression.kind === 'negative') return [{ k: 'neg', body: toVisualWithTargets(expression.body, targets, [...path, 'body']) }];
  if (expression.kind === 'power') return [{ k: 'pow', base: toVisualWithTargets(expression.base, targets, [...path, 'base']), exp: expression.exponent }];
  const body = [...toVisualWithTargets(expression.left, targets, [...path, 'left']), { k: 'op' as const, v: expression.op as Op }, ...toVisualWithTargets(expression.right, targets, [...path, 'right'])];
  return body;
}

function reduceExpression(source: string, parallel: boolean): Step[] {
  let expression = new Parser(source).parse();
  const steps: Step[] = [];
  for (let count = 0; count < 30; count++) {
    const target = nextTarget(expression);
    if (!target) break;
    const targets = parallel ? parallelTargets(expression) : [target];
    const stage = Math.min(...targets.map((item) => item.stage));
    const selected = targets.filter((item) => item.stage === stage);
    steps.push(makeStep(expression, selected, stage));
    expression = applyTargets(expression, selected);
  }
  const answer = valueOf(expression);
  steps.push({ label: 'Wynik', text: `Wynik: ${num(answer)}.`, latex: num(answer), visual: { line: intNodes(answer, false), stage: 99 } });
  return steps;
}

function applyTargets(expression: Expression, targets: Target[]): Expression {
  let result = expression;
  for (const target of [...targets].sort((a, b) => b.path.length - a.path.length)) {
    result = replaceAt(result, target.path, valueOf(target.node));
  }
  return result;
}

function parallelTargets(expression: Expression): Target[] {
  const terms = splitTerms(expression, []);
  const found = terms.map((term) => {
    const target = nextTarget(term.node);
    return target ? { ...target, path: [...term.path, ...target.path] } : null;
  }).filter((target): target is Target => target !== null);
  if (found.length === 0) return [nextTarget(expression)!];
  if (found.length < 2) return found;
  const stage = Math.min(...found.map((target) => target.stage));
  return found.filter((target) => target.stage === stage);
}

function splitTerms(expression: Expression, path: Path): Array<{ node: Expression; path: Path }> {
  if (typeof expression === 'object' && expression.kind === 'binary' && (expression.op === '+' || expression.op === '−')) {
    return [...splitTerms(expression.left, [...path, 'left']), ...splitTerms(expression.right, [...path, 'right'])];
  }
  return [{ node: expression, path }];
}

export function buildOrderedTask(type: string, seed: number, source: string, hint?: string, includeFast = false): Task {
  const mainSteps = reduceExpression(source, false);
  const methods: Method[] = [{ name: 'Sposób 1: po kolei', steps: mainSteps }];
  if (includeFast) {
    const fastSteps = reduceExpression(source, true);
    if (fastSteps.length < mainSteps.length && fastSteps.some((step) => (step.visual?.line.filter((node) => node.k === 'box').length ?? 0) > 1)) {
      const last = fastSteps.at(-1)!;
      const lines = (steps: Step[]) => steps.length - 1;
      fastSteps[fastSteps.length - 1] = { ...last, text: `${last.text.slice(0, -1)}, ten sam co sposobem po kolei, ale w ${lines(fastSteps)} krokach zamiast ${lines(mainSteps)}.` };
      methods.push({ name: 'Kilka części naraz', steps: fastSteps });
    }
  }
  return {
    type, seed, promptText: 'Oblicz.', promptLatex: toLatex(new Parser(source).parse()),
    answer: { kind: 'integer', value: valueOf(new Parser(source).parse()) }, methods, ...(hint ? { hint } : {}),
  };
}
