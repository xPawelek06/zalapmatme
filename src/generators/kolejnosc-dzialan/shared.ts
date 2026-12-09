import type { Task } from '../index';

export function task(type: string, seed: number, expression: string, value: number, work: string[], labels: string[], hint?: string): Task {
  return {
    type, seed, promptText: 'Oblicz.', promptLatex: formatMath(expression),
    answer: { kind: 'integer', value },
    methods: [{ name: 'Sposób 1: kolejność działań', steps: work.map((line, index) => ({
      label: labels[index],
      text: 'Wykonaj to działanie i zapisz wynik w całym wyrażeniu.',
      latex: formatMath(line),
    })) }],
    ...(hint ? { hint } : {}),
  };
}

function formatMath(expression: string): string {
  return expression.replaceAll('·', '\\cdot ').replaceAll('-', '−');
}

export function divisionHint(): string {
  return 'Mnożenie i dzielenie są równorzędne. Licz je od lewej do prawej: 12 : 3 · 2 = 4 · 2 = 8, a nie 12 : 6 = 2.';
}

export function powerHint(): string {
  return '−3² to −(3·3) = −9, a (−3)² = (−3)·(−3) = 9. Potęga dotyczy tylko tego, co stoi tuż pod nią.';
}
