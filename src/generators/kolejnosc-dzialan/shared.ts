import type { Task } from '../index';

export function task(type: string, seed: number, expression: string, value: number, work: string[], labels: string[], hint?: string): Task {
  return {
    type, seed, promptText: 'Oblicz.', promptLatex: formatMath(expression),
    answer: { kind: 'integer', value },
    methods: [{ name: 'Sposób 1: kolejność działań', steps: work.map((line, index) => ({
      label: labels[index],
      text: 'Wykonaj to działanie i zapisz wynik w całym wyrażeniu.',
      latex: formatMath(line),
      illustration: expressionIllustration(formatMath(line)),
    })) }],
    ...(hint ? { hint } : {}),
  };
}

function expressionIllustration(latex: string) {
  return { kind: 'expression' as const, latex, numbers: latex.match(/\d+/g)?.map(Number) ?? [] };
}

function formatMath(expression: string): string {
  return expression.replaceAll('·', '\\cdot ').replaceAll('-', '−');
}

export function divisionHint(expression: string, value: number): string {
  return `Mnożenie i dzielenie są równorzędne. W tym zadaniu policz od lewej: ${expression} = ${value}.`;
}

export function powerHint(expression: string, base: number, squared: number): string {
  return `W zadaniu ${expression} potęga dotyczy tylko podstawy ${base}: ${base} · ${base} = ${squared}.`;
}
