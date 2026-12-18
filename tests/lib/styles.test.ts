// Ramka pola do wpisania: kontrast co najmniej 3:1 do tła (białe pole i kremowa strona).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const tokens = readFileSync('src/styles/tokens.css', 'utf8');
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const contrast = (a: string, b: string) => { const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x); return (hi! + 0.05) / (lo! + 0.05); };
const token = (name: string) => tokens.match(new RegExp(`--${name}: (#[0-9A-Fa-f]{6})`))![1]!;

describe('pola do wpisania', () => {
  it('ramka ma kontrast co najmniej 3:1 do białego pola i do papieru', () => {
    expect(contrast(token('color-input-border'), '#FFFFFF')).toBeGreaterThanOrEqual(3);
    expect(contrast(token('color-input-border'), token('color-paper'))).toBeGreaterThanOrEqual(3);
  });
  it('ćwiczenia i zabawa z dniami używają tej ramki', () => {
    expect(readFileSync('src/styles/lesson.css', 'utf8')).toContain('border: 2px solid var(--color-input-border)');
    expect(readFileSync('src/styles/kids.css', 'utf8')).toMatch(/\.day-answer input \{[^}]*var\(--color-input-border\)/);
  });
});
