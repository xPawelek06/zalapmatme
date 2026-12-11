import { addFractions, divideFractions, fraction, gcd, lcm, multiplyFractions, subtractFractions, toImproperFraction, type Fraction } from '../../lib/fraction';
import { createRandom } from '../../lib/random';
import type { Step, Task } from '../index';
import type { MultiplesList, StepVisual, VNode } from '../visual';
import { fractionLatex, mixedLatex, task, timesWord, wholeWord } from './shared';

type BinaryOperator = '+' | '−' | '·' | ':';
type PathPart = 'left' | 'right';
type Expression =
  | { kind: 'value'; value: Fraction }
  | { kind: 'mixed'; whole: number; part: Fraction }
  | { kind: 'power'; base: Fraction }
  | { kind: 'binary'; op: BinaryOperator; left: Expression; right: Expression };
interface Target { path: PathPart[]; expression: Expression; stage: number }
interface Candidate { form: number; expression: Expression; prompt: string; powerBase: Fraction }

export function generateLevel3(seed: number): Task {
  const random = createRandom(seed);
  for (let attempt = 0; attempt < 500; attempt++) {
    const candidate = drawCandidate(random, (seed - 1) % 4);
    let steps: Step[] | null = null;
    try { steps = buildSteps(candidate.expression); } catch { continue; }
    if (!steps) continue;
    const answer = evaluate(candidate.expression);
    if (answer.numerator <= 0 || answer.numerator > 200 || answer.denominator > 36) continue;
    const base = candidate.powerBase;
    const hint = `(${base.numerator}/${base.denominator})² to ${base.numerator ** 2}/${base.denominator ** 2}: do potęgi podnosisz licznik i mianownik, nie tylko licznik.`;
    return task('ulamki-3', seed, candidate.prompt, answer, [{ name: 'Sposób 1: po kolei według ścieżki', steps }], hint);
  }
  return buildFallback(seed);
}

// Każda forma ma potęgę i 4–5 liczb. Forma zależy od ziarna, liczby są losowane.
function drawCandidate(random: ReturnType<typeof createRandom>, form: number): Candidate {
  const proper = (maxDenominator: number): Fraction => {
    for (;;) {
      const d = random.int(2, maxDenominator), n = random.int(1, d - 1);
      if (gcd(n, d) === 1) return fraction(n, d);
    }
  };
  const p = (f: Fraction) => value(f);
  const powerBase = proper(4);
  const pow = { kind: 'power' as const, base: powerBase };
  const powLatex = `(${fractionLatex(powerBase)})^{2}`;
  const part = proper(6);
  const mixed = { kind: 'mixed' as const, whole: random.int(1, 2), part };
  const mixedTex = mixedLatex(toImproperFraction(mixed.whole, part.numerator, part.denominator));
  const q = proper(6), r = proper(6), s = proper(6);
  if (form === 0) return { form, powerBase, prompt: `${powLatex} \\cdot ${fractionLatex(q)} + ${mixedTex} − ${fractionLatex(r)}`,
    expression: binary('−', binary('+', binary('·', pow, p(q)), mixed), p(r)) };
  if (form === 1) return { form, powerBase, prompt: `${powLatex} : ${fractionLatex(q)} + ${fractionLatex(r)} − ${fractionLatex(s)}`,
    expression: binary('−', binary('+', binary(':', pow, p(q)), p(r)), p(s)) };
  if (form === 2) return { form, powerBase, prompt: `${mixedTex} : ${fractionLatex(q)} + ${powLatex}`,
    expression: binary('+', binary(':', mixed, p(q)), pow) };
  return { form, powerBase, prompt: `${mixedTex} − ${powLatex} \\cdot ${fractionLatex(q)} + ${fractionLatex(r)}`,
    expression: binary('+', binary('−', mixed, binary('·', pow, p(q))), p(r)) };
}

function buildFallback(seed: number): Task {
  const base = fraction(2, 3), other = fraction(9, 8);
  const mixed = { kind: 'mixed' as const, whole: 1, part: fraction(1, 4) };
  const last = value(fraction(1, 6));
  const expression = binary('−', binary('+', binary('·', { kind: 'power', base }, value(other)), mixed), last);
  const steps = buildSteps(expression);
  if (!steps) throw new Error('Awaryjne zadanie ułamków musi spełniać limity.');
  return task('ulamki-3', seed, `(\\frac{2}{3})^{2} \\cdot \\frac{9}{8} + 1\\frac{1}{4} − \\frac{1}{6}`, fraction(19, 12), [{ name: 'Sposób 1: po kolei według ścieżki', steps }], '(2/3)² to 4/9: do potęgi podnosisz licznik i mianownik, nie tylko licznik.');
}

function value(value: Fraction): Expression { return { kind: 'value', value }; }
function binary(op: BinaryOperator, left: Expression, right: Expression): Expression { return { kind: 'binary', op, left, right }; }

function buildSteps(initial: Expression): Step[] | null {
  let expression = initial;
  const steps: Step[] = [];
  for (let count = 0; count < 20; count++) {
    const target = nextTarget(expression);
    if (!target) break;
    const action = buildAction(target.expression);
    if (!action) throw new Error(`Brak akcji dla ${JSON.stringify(target)} przy ${JSON.stringify(expression)}.`);
    if (!withinLimits(action.value)) throw new Error(`Limit w kroku ${action.label}: ${JSON.stringify(action.value)} przy ${JSON.stringify(expression)}.`);
    const line = nodesWithBox(expression, target.path, action.box);
    const visual: StepVisual = { line, stage: target.stage, ...(action.list ? { list: action.list } : {}) };
    steps.push({ label: action.label, text: action.text, latex: fractionLatex(evaluate(expression)), visual });
    expression = replaceAt(expression, target.path, action.replacement);
  }
  if (nextTarget(expression)) throw new Error(`Za dużo kroków lub nierozwiązane wyrażenie ${JSON.stringify(expression)}.`);
  const result = evaluate(expression);
  if (!withinLimits(result)) throw new Error(`Limit końcowy ${JSON.stringify(result)}.`);
  const simplified = fraction(result.numerator, result.denominator);
  const divisor = gcd(result.numerator, result.denominator);
  if (divisor > 1) {
    const reduced = fraction(result.numerator, result.denominator);
    steps.push({
      label: 'Skróć ułamek.',
      text: `${result.numerator} i ${result.denominator} dzielisz przez ${divisor}: ${result.numerator}/${result.denominator} = ${reduced.numerator}/${reduced.denominator}.`,
      latex: fractionLatex(simplified),
      visual: { stage: 6, line: [{ k: 'box', body: [cutFractionNode(result, reduced)], result: [fractionNode(reduced)] }] },
    });
  }
  if (simplified.numerator > simplified.denominator && simplified.numerator % simplified.denominator !== 0) {
    const whole = Math.floor(simplified.numerator / simplified.denominator);
    const remainder = simplified.numerator % simplified.denominator;
    const mixed = { kind: 'mixed', whole, part: fraction(remainder, simplified.denominator) } as const;
    steps.push({
      label: 'Wyłącz całości.',
      text: `W ${simplified.numerator} mieści się ${simplified.denominator} ${timesWord(whole)}, zostaje ${remainder}. Czyli ${whole} ${wholeWord(whole)} i ${remainder}/${simplified.denominator}.`,
      latex: mixedLatex(simplified),
      visual: { stage: 6, line: [{ k: 'box', body: [fractionNode(simplified)], result: [mixedNode(mixed)] }] },
    });
  }
  return steps;
}

interface Action { label: string; text: string; value: Fraction; replacement: Expression; box: Extract<VNode, { k: 'box' }>; list?: MultiplesList }

function buildAction(expression: Expression): Action | null {
  if (expression.kind === 'mixed') {
    const converted = toImproperFraction(expression.whole, expression.part.numerator, expression.part.denominator);
    const total = expression.whole * expression.part.denominator;
    return {
      label: 'Zamień liczbę mieszaną na ułamek niewłaściwy.',
      text: `${expression.whole} ${wholeWord(expression.whole)} to ${total}/${expression.part.denominator}, bo ${expression.whole} · ${expression.part.denominator} = ${total}. Dodajesz ${expression.part.numerator}/${expression.part.denominator}: ${total} + ${expression.part.numerator} = ${converted.numerator}. Czyli ${converted.numerator}/${converted.denominator}.`,
      value: converted,
      replacement: value(converted),
      box: { k: 'box', body: [mixedNode(expression)], result: [fractionNode(converted)] },
    };
  }
  if (expression.kind === 'power') {
    const result = fraction(expression.base.numerator ** 2, expression.base.denominator ** 2);
    return {
      label: 'Podnieś licznik i mianownik do kwadratu.',
      text: `Do potęgi podnosisz licznik i mianownik: ${expression.base.numerator}² = ${result.numerator}, ${expression.base.denominator}² = ${result.denominator}.`,
      value: result,
      replacement: value(result),
      box: { k: 'box', body: [{ k: 'pow', base: [fractionNode(expression.base)], exp: 2 }], result: [fractionNode(result)] },
    };
  }
  if (expression.kind !== 'binary') return null;
  const left = evaluate(expression.left), right = evaluate(expression.right);
  if (expression.op === ':') {
    const reciprocal = fraction(right.denominator, right.numerator);
    const replacement = binary('·', value(left), value(reciprocal));
    return {
      label: 'Zamień dzielenie na mnożenie przez odwrotność.',
      text: `Pierwszy ułamek zostaje, dzielenie zmieniasz na mnożenie, drugi ułamek odwracasz: ${right.numerator}/${right.denominator} → ${reciprocal.numerator}/${reciprocal.denominator}.`,
      value: divideFractions(left, right),
      replacement,
      box: { k: 'box', body: [...fractionNodes(left), { k: 'op', v: ':' }, ...fractionNodes(right)], result: [...fractionNodes(left), { k: 'op', v: '·' }, ...fractionNodes(reciprocal)] },
    };
  }
  if (expression.op === '·') {
    const firstDivisor = gcd(left.numerator, right.denominator);
    const secondDivisor = gcd(right.numerator, left.denominator);
    const reducedLeft = fraction(left.numerator / firstDivisor, left.denominator / secondDivisor);
    const reducedRight = fraction(right.numerator / secondDivisor, right.denominator / firstDivisor);
    const cross: VNode = {
      k: 'cross', left: { n: left.numerator, d: left.denominator }, right: { n: right.numerator, d: right.denominator },
      a: firstDivisor > 1 ? { by: firstDivisor, top: left.numerator / firstDivisor, bottom: right.denominator / firstDivisor } : null,
      b: secondDivisor > 1 ? { by: secondDivisor, top: right.numerator / secondDivisor, bottom: left.denominator / secondDivisor } : null,
    };
    const result = multiplyFractions(reducedLeft, reducedRight);
    const sayA = firstDivisor > 1
      ? `${left.numerator} i ${right.denominator} dzielisz przez ${firstDivisor}: zostaje ${left.numerator / firstDivisor} i ${right.denominator / firstDivisor}.`
      : `${left.numerator} i ${right.denominator} nie mają wspólnego dzielnika, więc tej przekątnej nie skracasz.`;
    const sayB = secondDivisor > 1
      ? `${right.numerator} i ${left.denominator} dzielisz przez ${secondDivisor}: zostaje ${right.numerator / secondDivisor} i ${left.denominator / secondDivisor}.`
      : `${right.numerator} i ${left.denominator} nie mają wspólnego dzielnika, więc tej przekątnej nie skracasz.`;
    return {
      label: 'Skróć na krzyż, potem pomnóż.',
      text: `${firstDivisor === 1 && secondDivisor === 1 ? `${left.numerator} i ${right.denominator} oraz ${right.numerator} i ${left.denominator} nie mają wspólnego dzielnika. Tu nic nie skrócisz.` : `${sayA} ${sayB}`} Potem mnożysz: ${reducedLeft.numerator} · ${reducedRight.numerator} = ${reducedLeft.numerator * reducedRight.numerator}, ${reducedLeft.denominator} · ${reducedRight.denominator} = ${reducedLeft.denominator * reducedRight.denominator}.`,
      value: result,
      replacement: value(result),
      box: { k: 'box', body: [cross], result: fractionNodes(result) },
    };
  }
  if (expression.op === '+' || expression.op === '−') {
    if (left.denominator !== right.denominator) return buildAdditionPreparation(expression, left, right);
    const numerator = expression.op === '+' ? left.numerator + right.numerator : left.numerator - right.numerator;
    const raw = { numerator, denominator: left.denominator };
    const result = expression.op === '+' ? addFractions(left, right) : subtractFractions(left, right);
    return {
      label: expression.op === '+' ? 'Dodaj liczniki.' : 'Odejmij liczniki.',
      text: `${left.numerator} ${expression.op} ${right.numerator} = ${numerator}. Mianownik ${left.denominator} zostaje.`,
      value: result,
      replacement: value(raw),
      box: { k: 'box', body: [...fractionNodes(left), { k: 'op', v: expression.op }, ...fractionNodes(right)], result: [fractionNode(raw)] },
    };
  }
  return null;
}

function buildAdditionPreparation(expression: Extract<Expression, { kind: 'binary' }>, left: Fraction, right: Fraction): Action {
  const common = lcm(left.denominator, right.denominator);
  const firstMul = common / left.denominator, secondMul = common / right.denominator;
  const first = { numerator: left.numerator * firstMul, denominator: common };
  const second = { numerator: right.numerator * secondMul, denominator: common };
  const list: MultiplesList = { d1: left.denominator, m1: multiples(left.denominator, common), d2: right.denominator, m2: multiples(right.denominator, common), lcm: common };
  const productValue = expression.op === '+' ? addFractions(left, right) : subtractFractions(left, right);
  const body = [...fractionNodes(left), { k: 'op' as const, v: expression.op }, ...fractionNodes(right)];
  if (left.denominator === 1 || right.denominator === 1) {
    // Całość zapisujesz od razu jako ułamek o mianowniku drugiego ułamka, bez listy wielokrotności 1.
    const whole = left.denominator === 1 ? left : right;
    const asFraction = left.denominator === 1 ? first : second;
    return {
      label: 'Zapisz całość jako ułamek o tym samym mianowniku.',
      text: `${whole.numerator} = ${whole.numerator * common}/${common}, bo ${whole.numerator} · ${common} = ${asFraction.numerator}.`,
      value: productValue,
      replacement: binary(expression.op, value(first), value(second)),
      box: { k: 'box', body, result: [{ k: 'frac', n: first.numerator, d: common }, { k: 'op', v: expression.op }, { k: 'frac', n: second.numerator, d: common }] },
    };
  }
  return {
    label: 'Znajdź wspólny mianownik.',
    text: `NWW to najmniejsza liczba, która dzieli się przez oba mianowniki. Wypisz wielokrotności i znajdź pierwszą wspólną: ${common}. ${firstMul > 1 ? `${common} : ${left.denominator} = ${firstMul}, więc pierwszy ułamek mnożysz przez ${firstMul}.` : `Pierwszy ułamek ma już mianownik ${common}, zostaje bez zmian.`} ${secondMul > 1 ? `${common} : ${right.denominator} = ${secondMul}, więc drugi ułamek mnożysz przez ${secondMul}.` : `Drugi ułamek ma już mianownik ${common}, zostaje bez zmian.`}`,
    value: productValue,
    replacement: binary(expression.op, value(first), value(second)),
    box: { k: 'box', body, result: [...fractionNodes(left, firstMul), { k: 'op', v: expression.op }, ...fractionNodes(right, secondMul)] },
    list,
  };
}

function nextTarget(expression: Expression): Target | null {
  const priorities = [
    { stage: 1, match: (node: Expression) => node.kind === 'mixed' },
    { stage: 2, match: (node: Expression) => node.kind === 'power' },
    { stage: 3, match: (node: Expression) => node.kind === 'binary' && node.op === ':' },
    { stage: 4, match: (node: Expression) => node.kind === 'binary' && node.op === '·' },
    { stage: 5, match: (node: Expression) => node.kind === 'binary' && (node.op === '+' || node.op === '−') },
  ];
  for (const priority of priorities) {
    const found = find(expression, [], priority.match);
    if (found) return { ...found, stage: priority.stage };
  }
  return null;
}

function find(expression: Expression, path: PathPart[], match: (node: Expression) => boolean): Omit<Target, 'stage'> | null {
  if (expression.kind === 'binary') {
    const child = find(expression.left, [...path, 'left'], match) ?? find(expression.right, [...path, 'right'], match);
    if (child) return child;
  }
  return match(expression) ? { expression, path } : null;
}

function replaceAt(expression: Expression, path: PathPart[], replacement: Expression): Expression {
  if (path.length === 0) return replacement;
  if (expression.kind !== 'binary') throw new Error('Nie można zastąpić części ułamka.');
  const [part, ...rest] = path;
  return part === 'left'
    ? { ...expression, left: replaceAt(expression.left, rest, replacement) }
    : { ...expression, right: replaceAt(expression.right, rest, replacement) };
}

function nodesWithBox(expression: Expression, path: PathPart[], box: Extract<VNode, { k: 'box' }>): VNode[] {
  if (path.length === 0) return [box];
  if (expression.kind !== 'binary') throw new Error('Nie można narysować zaznaczonej części.');
  return path[0] === 'left'
    ? [...nodesWithBox(expression.left, path.slice(1), box), { k: 'op', v: expression.op }, ...nodes(expression.right)]
    : [...nodes(expression.left), { k: 'op', v: expression.op }, ...nodesWithBox(expression.right, path.slice(1), box)];
}

function nodes(expression: Expression): VNode[] {
  if (expression.kind === 'value') return fractionNodes(expression.value);
  if (expression.kind === 'mixed') return [mixedNode(expression)];
  if (expression.kind === 'power') return [{ k: 'pow', base: fractionNodes(expression.base), exp: 2 }];
  return [...nodes(expression.left), { k: 'op', v: expression.op }, ...nodes(expression.right)];
}

function fractionNodes(value: Fraction, multiplier?: number): VNode[] {
  if (value.denominator === 1 && !multiplier) return [{ k: 'int', v: value.numerator }];
  return [{ k: 'frac', n: value.numerator, d: value.denominator, ...(multiplier && multiplier > 1 ? { mul: multiplier } : {}) }];
}

function fractionNode(value: Fraction): VNode {
  return value.denominator === 1 ? { k: 'int', v: value.numerator } : { k: 'frac', n: value.numerator, d: value.denominator };
}

function cutFractionNode(value: Fraction, reduced: Fraction): VNode {
  if (value.denominator === 1) return fractionNode(value);
  return {
    k: 'frac', n: value.numerator, d: value.denominator,
    cutN: { to: reduced.numerator, mark: 'cut' },
    cutD: { to: reduced.denominator, mark: 'cut' },
  };
}

function mixedNode(value: Extract<Expression, { kind: 'mixed' }>): VNode {
  return { k: 'mixed', w: value.whole, n: value.part.numerator, d: value.part.denominator };
}

function evaluate(expression: Expression): Fraction {
  if (expression.kind === 'value') return expression.value;
  if (expression.kind === 'mixed') return toImproperFraction(expression.whole, expression.part.numerator, expression.part.denominator);
  if (expression.kind === 'power') return fraction(expression.base.numerator ** 2, expression.base.denominator ** 2);
  const left = evaluate(expression.left), right = evaluate(expression.right);
  if (expression.op === '+') return addFractions(left, right);
  if (expression.op === '−') return subtractFractions(left, right);
  if (expression.op === '·') return multiplyFractions(left, right);
  return divideFractions(left, right);
}

function withinLimits(value: Fraction): boolean {
  return value.numerator > 0 && value.numerator <= 200 && value.denominator > 0 && value.denominator <= 36;
}

function multiples(divisor: number, common: number): number[] {
  const values = Array.from({ length: common / divisor }, (_, index) => (index + 1) * divisor);
  return values.length > 10 ? [...values.slice(0, 4), common] : values;
}

