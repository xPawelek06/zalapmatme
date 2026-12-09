export type Answer =
  | { kind: 'integer'; value: number }
  | { kind: 'fraction'; num: number; den: number }
  | { kind: 'mixed'; whole: number; num: number; den: number }
  | { kind: 'decimal'; value: string }
  | { kind: 'power'; base: Answer; exponent: number }
  | { kind: 'root'; coef: number; radicand: number; index: 2 | 3 }
  | { kind: 'between'; low: number; high: number };

export function formatPolishNumber(value: number): string {
  return new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 10 }).format(value).replace(/^-/, '−');
}

export function answerToLatex(answer: Answer): string {
  switch (answer.kind) {
    case 'integer': return formatPolishNumber(answer.value);
    case 'fraction': return `\\frac{${answer.num}}{${answer.den}}`;
    case 'mixed': return `${answer.whole}\\frac{${answer.num}}{${answer.den}}`;
    case 'decimal': return answer.value.replace(',', '{,}');
    case 'power': return `${answerToLatex(answer.base)}^{${answer.exponent}}`;
    case 'root': return answer.index === 2
      ? `${answer.coef === 1 ? '' : answer.coef}\\sqrt{${answer.radicand}}`
      : `\\sqrt[3]{${answer.radicand}}`;
    case 'between': return `między ${answer.low} a ${answer.high}`;
  }
}
