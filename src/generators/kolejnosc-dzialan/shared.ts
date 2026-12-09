import type { Task } from '../index';

export function task(type: string, seed: number, expression: string, value: number, work: string[], hint?: string): Task {
  return {
    type, seed, promptText: 'Oblicz.', promptLatex: expression.replaceAll('·', '\\cdot '),
    answer: { kind: 'integer', value },
    methods: [{ name: 'Sposób 1: kolejność działań', steps: work.map((line, index) => ({
      label: ['Wykonaj działanie z pierwszeństwem', 'Oblicz pozostałe działania'][Math.min(index, 1)],
      text: index === work.length - 1 ? 'Oblicz pozostałe działania i sprawdź wynik.' : 'Wykonaj działanie o pierwszeństwie. Zapisz całe wyrażenie po tej zmianie.',
      latex: line.replaceAll('·', '\\cdot '),
    })) }],
    ...(hint ? { hint } : {}),
  };
}

export function divisionHint(): string {
  return 'Mnożenie i dzielenie są równorzędne. Licz je od lewej do prawej: 12 : 3 · 2 = 4 · 2 = 8, a nie 12 : 6 = 2.';
}

export function powerHint(): string {
  return '−3² to −(3·3) = −9, a (−3)² = (−3)·(−3) = 9. Potęga dotyczy tylko tego, co stoi tuż pod nią.';
}
