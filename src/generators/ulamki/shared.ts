import type { Answer } from '../../lib/answers';
import { fraction, gcd, type Fraction } from '../../lib/fraction';
import type { Method, Step, Task } from '../index';
import type { MultiplesList, StepVisual, VNode } from '../visual';

export function fractionLatex(value: Fraction): string {
  return value.denominator === 1 ? `${value.numerator}` : `\\frac{${value.numerator}}{${value.denominator}}`;
}

export function mixedLatex(value: Fraction): string {
  const whole = Math.floor(value.numerator / value.denominator);
  const numerator = value.numerator % value.denominator;
  if (numerator === 0) return `${whole}`;
  const part = `\\frac{${numerator}}{${value.denominator}}`;
  return whole === 0 ? part : `${whole}${part}`;
}

export function answerFor(value: Fraction): Answer {
  const reduced = fraction(value.numerator, value.denominator);
  if (reduced.denominator === 1) return { kind: 'integer', value: reduced.numerator };
  if (reduced.numerator < reduced.denominator) {
    return { kind: 'fraction', num: reduced.numerator, den: reduced.denominator };
  }
  const whole = Math.floor(reduced.numerator / reduced.denominator);
  return { kind: 'mixed', whole, num: reduced.numerator % reduced.denominator, den: reduced.denominator };
}

export function fractionStep(label: string, text: string, latex: string, override?: StepVisual): Step {
  const line = parseVisual(latex);
  const stage = getStage(label);
  const visual: StepVisual = override ?? { line, stage };
  if (label.includes('wspólny mianownik')) visual.list = makeList(text);
  if (label.includes('Rozszerz') && !override) addMultipliers(visual.line, text);
  if (label.includes('krzyż') && !override) visual.line = [makeCross(text, line)];
  if (label.includes('krzyż')) text = text.replace(/Dzielisz (\d+) i (\d+) przez (\d+)\./g, (_, a: string, b: string, by: string) => `Dzielisz ${a} i ${b} przez ${by}, zostaje ${Number(a) / Number(by)} i ${Number(b) / Number(by)}.`);
  if (label.includes('Skróć') || label.includes('Skróć')) addCuts(visual.line, text);
  if (!override && (label.includes('Dodaj liczniki') || label.includes('Odejmij liczniki') || label.includes('Pomnóż'))) {
    visual.line = [{ k: 'box', body: operationBody(label, text, line), result: line }];
  }
  return { label, text, latex, visual };
}

// Ramka działania pokazuje to, co liczysz (np. 3/7 − 1/7), a pod nią wynik (2/7).
function operationBody(label: string, text: string, result: VNode[]): VNode[] {
  const target = result[0];
  if (label.includes('Pomnóż')) {
    const match = text.match(/(\d+) · (\d+) = \d+\. (\d+) · (\d+) = \d+/);
    if (match) return [
      { k: 'frac', n: Number(match[1]), d: Number(match[3]) },
      { k: 'op', v: '·' },
      { k: 'frac', n: Number(match[2]), d: Number(match[4]) },
    ];
    return result;
  }
  const match = text.match(/(\d+) ([+−]) (\d+) = \d+/);
  if (!match || target?.k !== 'frac') return result;
  return [
    { k: 'frac', n: Number(match[1]), d: target.d },
    { k: 'op', v: match[2] as '+' | '−' },
    { k: 'frac', n: Number(match[3]), d: target.d },
  ];
}

function parseVisual(latex: string): VNode[] {
  const tokens = latex.match(/\d+\\frac\{\d+\}\{\d+\}|\\frac\{\d+\}\{\d+\}|\\cdot|\d+|[()+−:·]/g) ?? [];
  const nodes: VNode[] = [];
  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index]!;
    const mixed = token.match(/^(\d+)\\frac\{(\d+)\}\{(\d+)\}$/);
    const proper = token.match(/^\\frac\{(\d+)\}\{(\d+)\}$/);
    if (mixed) nodes.push({ k: 'mixed', w: Number(mixed[1]), n: Number(mixed[2]), d: Number(mixed[3]) });
    else if (proper) nodes.push({ k: 'frac', n: Number(proper[1]), d: Number(proper[2]) });
    else if (token === '\\cdot' || token === '·' || token === ':' || token === '+' || token === '−') nodes.push({ k: 'op', v: token === '\\cdot' ? '·' : token as '+' | '−' | '·' | ':' });
    else if (token === '(' || token === ')') nodes.push({ k: 'paren', v: token });
    else nodes.push({ k: 'int', v: Number(token) });
  }
  return nodes;
}

function getStage(label: string): number {
  if (label.startsWith('Skróć ułamek') || label.includes('wyłącz') || label.includes('Wyłącz')) return 6;
  if (label.includes('mieszane') || label.includes('niewłaściwe')) return 1;
  if (label.includes('potęg')) return 2;
  if (label.includes('odwrotn')) return 3;
  if (label.includes('krzyż') || label.includes('Pomnóż')) return 4;
  if (label.includes('mianownik') || label.includes('licznik')) return 5;
  return 6;
}

function makeList(text: string): MultiplesList | undefined {
  const match = text.match(/NWW\((\d+), (\d+)\) = (\d+)/);
  if (!match) return undefined;
  const d1 = Number(match[1]), d2 = Number(match[2]), lcm = Number(match[3]);
  return { d1, d2, lcm, m1: multiples(d1, lcm), m2: multiples(d2, lcm) };
}

function multiples(divisor: number, lcm: number): number[] {
  const values = Array.from({ length: lcm / divisor }, (_, index) => (index + 1) * divisor);
  return values.length > 10 ? [...values.slice(0, 4), lcm] : values;
}

function addMultipliers(line: VNode[], text: string): void {
  const values = [...text.matchAll(/mnożysz przez (\d+)/g)].map((match) => Number(match[1])).filter((value) => value > 1);
  const fractions = line.filter((node): node is Extract<VNode, { k: 'frac' }> => node.k === 'frac');
  fractions.forEach((value, index) => {
    const multiplier = values[index];
    if (!multiplier) return;
    line[line.indexOf(value)] = { ...value, n: value.n / multiplier, d: value.d / multiplier, mul: multiplier };
  });
}

function makeCross(text: string, line: VNode[]): VNode {
  const pairs = [...text.matchAll(/Dzielisz (\d+) i (\d+) przez (\d+)|(\d+) i (\d+) nie mają wspólnego dzielnika/g)].map((match) => match[1]
    ? { first: Number(match[1]), second: Number(match[2]), by: Number(match[3]) }
    : { first: Number(match[4]), second: Number(match[5]), by: 1 });
  const operands = line.filter((node) => node.k === 'frac' || node.k === 'int').map((node) => node.k === 'frac' ? node : { k: 'frac' as const, n: node.v, d: 1 });
  const left = operands[0] ?? { k: 'frac' as const, n: 1, d: 1 };
  const right = operands[1] ?? { k: 'frac' as const, n: 1, d: 1 };
  const a = pairs[0] ?? { first: left.n, second: right.d, by: 1 };
  const b = pairs[1] ?? { first: right.n, second: left.d, by: 1 };
  return {
    k: 'cross',
    left: { n: left.n, d: left.d },
    right: { n: right.n, d: right.d },
    a: a.by > 1 ? { by: a.by, top: left.n / a.by, bottom: right.d / a.by } : null,
    b: b.by > 1 ? { by: b.by, top: right.n / b.by, bottom: left.d / b.by } : null,
  };
}

function addCuts(line: VNode[], text: string): void {
  const match = text.match(/(?:Podziel|Dzielisz) (?:licznik )?(\d+) i (?:mianownik )?(\d+) przez (\d+)/);
  if (!match) return;
  const originalN = Number(match[1]), originalD = Number(match[2]), divisor = Number(match[3]);
  const cutFraction: VNode = { k: 'frac', n: originalN, d: originalD,
    cutN: { to: originalN / divisor, mark: 'cut' }, cutD: { to: originalD / divisor, mark: 'cut' } };
  line.splice(0, line.length, cutFraction);
}

export function simplifiedSteps(value: Fraction): Step[] {
  const divisor = gcd(value.numerator, value.denominator);
  const steps: Step[] = [];
  const reduced = fraction(value.numerator, value.denominator);
  if (divisor > 1) {
    steps.push(fractionStep(
      'Skróć ułamek, bo licznik i mianownik mają wspólny dzielnik.',
      reduced.denominator === 1
        ? `Podziel ${value.numerator} i ${value.denominator} przez ${divisor}: ${value.numerator}/${value.denominator} = ${reduced.numerator}.`
        : `Podziel licznik ${value.numerator} i mianownik ${value.denominator} przez ${divisor}. Wartość ułamka się nie zmieni.`,
      reduced.denominator === 1 ? `${reduced.numerator}` : fractionLatex(reduced),
    ));
  }
  return [...steps, ...mixedNumberSteps(reduced)];
}

/** „jeden raz”, „dwa razy”, … słowem, żeby „6 2 razy” nie czytało się jak 62. */
export function timesWord(count: number): string {
  const words = ['zero razy', 'jeden raz', 'dwa razy', 'trzy razy', 'cztery razy', 'pięć razy', 'sześć razy', 'siedem razy', 'osiem razy', 'dziewięć razy', 'dziesięć razy',
    'jedenaście razy', 'dwanaście razy', 'trzynaście razy', 'czternaście razy', 'piętnaście razy', 'szesnaście razy', 'siedemnaście razy', 'osiemnaście razy', 'dziewiętnaście razy', 'dwadzieścia razy'];
  return words[count] ?? `${count} razy`;
}

export function wholeWord(whole: number): string {
  if (whole === 1) return 'cała';
  const last = whole % 10, lastTwo = whole % 100;
  return last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? 'całe' : 'całych';
}

export function mixedNumberSteps(value: Fraction): Step[] {
  if (value.numerator <= value.denominator || value.numerator % value.denominator === 0) return [];
  const whole = Math.floor(value.numerator / value.denominator);
  const remainder = value.numerator % value.denominator;
  return [{
    label: 'Wyłącz całości, bo licznik jest większy od mianownika.',
    text: `W ${value.numerator} mieści się ${value.denominator} ${timesWord(whole)}, zostaje ${remainder}. Czyli ${whole} ${wholeWord(whole)} i ${remainder}/${value.denominator}.`,
    latex: mixedLatex(value),
    visual: { stage: 6, line: [{ k: 'box', body: [{ k: 'frac', n: value.numerator, d: value.denominator }], result: [{ k: 'mixed', w: whole, n: remainder, d: value.denominator }] }] },
  }];
}

export function task(
  type: string,
  seed: number,
  promptLatex: string,
  answer: Fraction,
  methods: Method[],
  hint?: string,
): Task {
  const plainHint = hint?.replace(/\\frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\\cdot/g, '·').replace(/\^\{?(\d+)\}?/g, (_, power: string) => power === '2' ? '²' : power === '3' ? '³' : power);
  const finalizedMethods = methods.map((method) => {
    const steps = [...method.steps];
    if (steps.at(-1)?.visual?.stage !== 99) steps.push(resultStep(answer));
    return { ...method, steps };
  });
  return {
    type,
    seed,
    promptText: 'Oblicz.',
    promptLatex,
    answer: answerFor(answer),
    methods: finalizedMethods,
    ...(plainHint ? { hint: plainHint } : {}),
  };
}

export function mixedPlain(value: Fraction): string {
  const whole = Math.floor(value.numerator / value.denominator);
  const numerator = value.numerator % value.denominator;
  if (numerator === 0) return `${whole}`;
  return whole === 0 ? `${numerator}/${value.denominator}` : `${whole} ${numerator}/${value.denominator}`;
}

function resultStep(value: Fraction): Step {
  const answer = answerFor(value);
  const nodes: VNode[] = answer.kind === 'integer'
    ? [{ k: 'int', v: answer.value }]
    : answer.kind === 'fraction'
      ? [{ k: 'frac', n: answer.num, d: answer.den }]
      : answer.kind === 'mixed'
        ? [{ k: 'mixed', w: answer.whole, n: answer.num, d: answer.den }]
        : [];
  const reducedValue = fraction(value.numerator, value.denominator);
  const plainAnswer = mixedPlain(reducedValue);
  return {
    label: 'Wynik',
    text: `Wynik: ${plainAnswer}.`,
    latex: mixedLatex(reducedValue),
    visual: { line: nodes, stage: 99 },
  };
}

export function properFraction(numerator: number, denominator: number): Fraction {
  return fraction(numerator, denominator);
}
