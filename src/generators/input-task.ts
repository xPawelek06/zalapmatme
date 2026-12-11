// Zadanie z polami do wpisania (od lekcji 1 działu Ułamki, makieta docs/mockups/ulamki-lekcja-1.html).
// Teksty (prompt, steps, hint) mogą zawierać ułamki w zapisie „{{3/8}}” (patrz richText).

export type InputField =
  | { kind: 'num'; label: string; answer: number; step: number }
  | { kind: 'frac'; label: string; answer: [number, number]; step: number }
  | { kind: 'text'; label: string; answer: string; step: number }
  /** liczba mieszana: [część całkowita, licznik, mianownik] */
  | { kind: 'mixed'; label: string; answer: [number, number, number]; step: number }
  /** wybór jednej z odpowiedzi przyciskiem */
  | { kind: 'choice'; label: string; options: string[]; answer: string; step: number };

export interface InputStep { label: string; text: string }

export interface InputTask {
  type: string;
  seed: number;
  prompt: string;
  /** SVG rysunku (pasek, koło), jeśli zadanie go ma */
  picture?: string;
  /** układ pól: „row” obok siebie, „division” jako [ ] : [ ] */
  layout?: 'row' | 'division';
  fields: InputField[];
  steps: InputStep[];
  hint: string;
}

export type InputGenerator = (seed: number) => InputTask;

/** Porównanie słów: bez wielkości liter, nadmiarowych spacji i polskich znaków. */
export function normalizeWords(value: string): string {
  return value.toLowerCase().trim().replace(/\s+/g, ' ').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
}

export function parseWholeNumber(value: string): number | null {
  const trimmed = value.trim();
  return /^\d{1,6}$/.test(trimmed) ? Number(trimmed) : null;
}

export interface FieldResult { ok: boolean; parts: boolean[]; missingDiacritics: boolean }

/** Ile okienek ma pole: ułamek 2, liczba mieszana 3, reszta 1. */
export function fieldParts(field: InputField): number {
  return field.kind === 'frac' ? 2 : field.kind === 'mixed' ? 3 : 1;
}

/** Sprawdza jedno pole. values: wartości kolejnych okienek pola. */
export function checkField(field: InputField, values: string[]): FieldResult {
  if (field.kind === 'frac' || field.kind === 'mixed') {
    const parts = (field.answer as number[]).map((expected, index) => parseWholeNumber(values[index] ?? '') === expected);
    return { ok: parts.every(Boolean), parts, missingDiacritics: false };
  }
  if (field.kind === 'choice') {
    const ok = values[0] === field.answer;
    return { ok, parts: [ok], missingDiacritics: false };
  }
  if (field.kind === 'num') {
    const ok = parseWholeNumber(values[0] ?? '') === field.answer;
    return { ok, parts: [ok], missingDiacritics: false };
  }
  const given = values[0] ?? '';
  const ok = normalizeWords(given) === normalizeWords(field.answer);
  const exact = given.toLowerCase().trim().replace(/\s+/g, ' ') === field.answer;
  return { ok, parts: [ok], missingDiacritics: ok && !exact };
}
