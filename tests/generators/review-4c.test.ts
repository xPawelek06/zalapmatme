import { describe, expect, it } from 'vitest';
import { generateTask, generators } from '../../src/generators';
import type { VNode } from '../../src/generators/visual';

// Własna arytmetyka ułamków (niezależna od src/lib/fraction).
type Q = [number, number];
const g = (a: number, b: number): number => (b === 0 ? Math.abs(a) : g(b, a % b));
const q = (n: number, d: number): Q => { const k = g(n, d) || 1; return [n / k * Math.sign(d), Math.abs(d) / k]; };
const ops: Record<string, (a: Q, b: Q) => Q> = {
  '+': (a, b) => q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]),
  '−': (a, b) => q(a[0] * b[1] - b[0] * a[1], a[1] * b[1]),
  '·': (a, b) => q(a[0] * b[0], a[1] * b[1]),
  ':': (a, b) => q(a[0] * b[1], a[1] * b[0]),
};

// Wartość prostej linii (liczby, ułamki, mieszane, działania). null, gdy linia ma coś innego.
function value(nodes: VNode[]): Q | null {
  const terms: (Q | string)[] = [];
  for (const node of nodes) {
    if (node.k === 'int') terms.push(q(node.v, 1));
    else if (node.k === 'frac') terms.push(q(node.n, node.d));
    else if (node.k === 'mixed') terms.push(q(node.w * node.d + node.n, node.d));
    else if (node.k === 'op') terms.push(node.v);
    else return null;
  }
  const first: (Q | string)[] = [terms[0]!];
  for (let i = 1; i < terms.length; i += 2) {
    const op = terms[i] as string, right = terms[i + 1] as Q;
    if (op === '·' || op === ':') first[first.length - 1] = ops[op]!(first.at(-1) as Q, right);
    else first.push(op, right);
  }
  let acc = first[0] as Q;
  for (let i = 1; i < first.length; i += 2) acc = ops[first[i] as string]!(acc, first[i + 1] as Q);
  return acc;
}

function boxes(nodes: VNode[]): Extract<VNode, { k: 'box' }>[] {
  return nodes.flatMap((node) => node.k === 'box' ? [node, ...boxes(node.body)] : node.k === 'pow' ? boxes(node.base) : []);
}

const SEEDS = Array.from({ length: 1000 }, (_, i) => i + 1);

describe('Etap 4c: poprawki po review 4b', () => {
  it('(4) wynik: etykieta „Wynik”, liczba mieszana ze spacją, bez zera przed ułamkiem', () => {
    for (const type of Object.keys(generators)) for (const seed of SEEDS) {
      const task = generateTask(type, seed);
      for (const method of task.methods) {
        const last = method.steps.at(-1)!;
        expect(last.label).toBe('Wynik');
        expect(last.text).not.toMatch(/Wynik: 0\d/);
        if (task.answer.kind === 'mixed') expect(last.text).toBe(`Wynik: ${task.answer.whole} ${task.answer.num}/${task.answer.den}.`);
        if (task.answer.kind === 'fraction') expect(last.text).toBe(`Wynik: ${task.answer.num}/${task.answer.den}.`);
      }
    }
  });

  it('(1, 11) w każdej ramce wynik ma tę samą wartość co działanie i różni się od niego zapisem', () => {
    for (const type of Object.keys(generators)) for (const seed of SEEDS.slice(0, 300)) {
      for (const method of generateTask(type, seed).methods) for (const step of method.steps) {
        for (const box of boxes(step.visual.line)) {
          const body = value(box.body), result = value(box.result);
          expect(JSON.stringify(box.body), `${type} #${seed} ${step.label}`).not.toBe(JSON.stringify(box.result));
          if (body && result) expect(result, `${type} #${seed} ${step.label}`).toEqual(body);
        }
      }
    }
  });

  it('(12) w tekstach kroków i podpowiedziach nie ma LaTeX-a, nie ma dzielenia ułamka przez ten sam ułamek', () => {
    for (const type of Object.keys(generators)) for (const seed of SEEDS) {
      const task = generateTask(type, seed);
      expect(task.hint ?? '').not.toMatch(/[\\{}^]/);
      for (const method of task.methods) for (const step of method.steps) expect(`${step.label} ${step.text}`).not.toMatch(/[\\{}^]/);
      const same = task.promptLatex.match(/^\\frac\{(\d+)\}\{(\d+)\} : \\frac\{(\d+)\}\{(\d+)\}$/);
      if (same) expect(`${same[1]}/${same[2]}`).not.toBe(`${same[3]}/${same[4]}`);
    }
  });

  it('(6) w src nie ma zepsutego kodowania ani BOM', () => {
    const files = import.meta.glob('/src/**/*.{ts,tsx,astro,css}', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
    expect(Object.keys(files).length).toBeGreaterThan(10);
    for (const [file, text] of Object.entries(files)) {
      expect(text.charCodeAt(0), file).not.toBe(0xfeff);
      expect(text, file).not.toMatch(/[ĹÄÂ]/);
    }
  });
});

describe('Etap 4c: kolejność działań, poziom 3', () => {
  const forms = [/^\d+ − \(/, /^\(\d+ \+ \d+\) \\cdot/, /^\d+ \\cdot \(\d+ − \d+\)\^\{2\} − \(/, /^\(\d+ − \d+\)\^\{2\} :/, /^−\d+\^\{2\}/];
  it('(8) każda z 5 form w 15–25% ziaren, bez mnożenia i dzielenia przez 1', () => {
    const counts = [0, 0, 0, 0, 0];
    for (let seed = 1; seed <= 1000; seed++) {
      const latex = generateTask('kolejnosc-3', seed).promptLatex;
      const index = forms.findIndex((form) => form.test(latex));
      expect(index, latex).toBeGreaterThanOrEqual(0);
      counts[index]!++;
      expect(latex, latex).not.toMatch(/(?:\\cdot|:) 1(?!\d)|(?<!\d)1 \\cdot/);
    }
    for (const count of counts) { expect(count).toBeGreaterThanOrEqual(150); expect(count).toBeLessThanOrEqual(250); }
  });

  it('(7) ostatni krok przed wynikiem to jedno działanie, liczby ujemne ze znakiem − i w nawiasie', () => {
    for (let seed = 1; seed <= 1000; seed++) {
      const task = generateTask('kolejnosc-3', seed);
      for (const method of task.methods) {
        const beforeResult = method.steps.at(-2)!;
        expect(beforeResult.visual.line.length, `#${seed} ${method.name}`).toBe(1);
        expect(beforeResult.visual.line[0]!.k).toBe('box');
        for (const step of method.steps) expect(step.text, `#${seed}`).not.toMatch(/-\d/);
        for (const step of method.steps) expect(step.text, `#${seed}`).not.toMatch(/(?:·|\+|−|\d :) −\d/);
      }
      const power = task.methods[0]!.steps.find((step) => step.label.startsWith('Stopień 2'));
      if (power) expect(JSON.stringify(power.visual.line)).toContain('"k":"box","body":[{"k":"pow"');
    }
  });
});

describe('Etap 4c: ułamki, poziom 3', () => {
  it('(9) każde ziarno ma potęgę, co najmniej 300 różnych zadań na 1000 ziaren, podpowiedź o potędze z zadania', () => {
    const prompts = new Set<string>();
    for (let seed = 1; seed <= 1000; seed++) {
      const task = generateTask('ulamki-3', seed);
      prompts.add(task.promptLatex);
      const power = task.promptLatex.match(/\(\\frac\{(\d+)\}\{(\d+)\}\)\^\{2\}/);
      expect(power, task.promptLatex).not.toBeNull();
      expect(task.hint).toContain(`(${power![1]}/${power![2]})²`);
      expect((task.promptLatex.match(/\\frac/g) ?? []).length).toBeGreaterThanOrEqual(3);
    }
    expect(prompts.size).toBeGreaterThanOrEqual(300);
  });

  it('(10) po skróceniu na krzyż wynik mnożenia jest w ramce, bez listy wielokrotności liczby 1', () => {
    for (let seed = 1; seed <= 1000; seed++) for (const step of generateTask('ulamki-3', seed).methods[0]!.steps) {
      if (step.visual.list) expect(step.visual.list.d1 * step.visual.list.d2).not.toBe(step.visual.list.lcm === 1 ? 1 : 0);
      if (step.visual.list) { expect(step.visual.list.d1).toBeGreaterThan(1); expect(step.visual.list.d2).toBeGreaterThan(1); }
      if (step.label.includes('krzyż')) {
        const box = step.visual.line.flatMap((node) => node.k === 'box' ? [node] : [])[0]!;
        expect(box.result.some((node) => node.k === 'op'), `#${seed}`).toBe(false);
        expect(step.text).toContain('Potem mnożysz');
      }
    }
  });
});

describe('Poprawki po review 4c i 5 (docs/raporty/review-4c-5.md)', () => {
  const all = (type: string) => SEEDS.map((seed) => generateTask(type, seed));

  it('K1, W3, D5: podpowiedź nie podaje dobrego wyniku jako błędnego', () => {
    for (const type of ['potegi-1', 'potegi-2', 'potegi-3']) for (const task of all(type)) {
      const hint = task.hint ?? '';
      expect(hint, hint).not.toMatch(/= (\S+), a nie \1[.,]/);
      if (task.answer.kind === 'integer') expect(hint, hint).not.toContain(`a nie ${task.promptLatex.replace(/\^\{(\d+)\}/, ' · $1')} = ${task.answer.value}`);
      const wrongFraction = hint.match(/\((\d+)\/(\d+)\)² = \d+\/\d+, a nie (\d+)\/(\d+)/);
      if (wrongFraction) expect(`${wrongFraction[3]}/${wrongFraction[4]}`).not.toBe(`${wrongFraction[1]}/${wrongFraction[2]}`);
    }
  });

  it('W2: potęgi bez „dwa razy 7”, W4: dwukropek tylko jako dzielenie', () => {
    for (const type of ['potegi-1', 'potegi-2', 'potegi-3']) for (const task of all(type)) for (const step of task.methods[0]!.steps) {
      expect(step.text, step.text).not.toMatch(/(?:jeden|dwa|trzy|cztery|pięć|sześć|siedem|osiem|dziewięć|dziesięć) razy \d/);
      expect(step.text, step.text).not.toMatch(/[⁰¹²³⁴⁵⁶⁷⁸⁹]: \d/);
    }
  });

  it('W5, W6: kolejność 3 bez mnożenia i dzielenia przez 1, 0, −1, wyniki pośrednie od −100 do 400', () => {
    for (const task of all('kolejnosc-3')) for (const step of task.methods[0]!.steps) {
      expect(step.text, step.text).not.toMatch(/[·:] (?:1|0|\(−1\))(?!\d)|(?<![\d−])(?:1|0) ·/);
      for (const match of step.text.matchAll(/= ([−-]?\d+)/g)) {
        const value = Number(match[1]!.replace('−', '-'));
        expect(value, step.text).toBeGreaterThanOrEqual(-100);
        expect(value, step.text).toBeLessThanOrEqual(400);
      }
    }
  });

  it('W8: liczba razy słowem, W9: sposób „naraz” porównuje liczbę kroków, D12: skracanie to stopień 6', () => {
    for (const type of ['ulamki-1', 'ulamki-2', 'ulamki-3']) for (const task of all(type)) for (const method of task.methods) for (const step of method.steps) {
      expect(step.text, step.text).not.toMatch(/mieści się \d+ \d+ razy/);
      if (step.label.startsWith('Skróć ułamek')) expect(step.visual.stage).toBe(6);
    }
    for (const task of all('kolejnosc-3')) {
      const fast = task.methods.find((method) => method.name === 'Kilka części naraz');
      if (fast) expect(fast.steps.at(-1)!.text).toMatch(/w \d+ krokach zamiast \d+\.$/);
    }
  });
});
