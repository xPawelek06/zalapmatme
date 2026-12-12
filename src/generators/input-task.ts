// Zadanie z polami do wpisania (od lekcji 1 działu Ułamki, makieta docs/mockups/ulamki-lekcja-1.html).
// Teksty (prompt, steps, hint) mogą zawierać ułamki w zapisie „{{3/8}}” (patrz richText).

import { normalizeDecimal, parseDecimal } from '../lib/decimal';

export type InputField =
  | { kind: 'num'; label: string; answer: number; step: number }
  | { kind: 'frac'; label: string; answer: [number, number]; step: number }
  | { kind: 'text'; label: string; answer: string; step: number }
  /** liczba mieszana: [część całkowita, licznik, mianownik] */
  | { kind: 'mixed'; label: string; answer: [number, number, number]; step: number }
  /** ułamek dziesiętny, odpowiedź z przecinkiem, np. „0,75” (0,750 i 0.75 też uznane) */
  | { kind: 'dec'; label: string; answer: string; step: number }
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

export interface FieldResult { ok: boolean; parts: boolean[]; missingDiacritics: boolean;
  /** zła postać, ale dobra wartość, np. 6/8 zamiast 3/4 */
  sameValue?: true }

/** Czy wpisany ułamek albo liczba mieszana ma tę samą wartość co odpowiedź (mnożenie na krzyż, bez floatów). */
function hasSameValue(answer: number[], values: string[]): boolean {
  const given = answer.map((_, index) => parseWholeNumber(values[index] ?? ''));
  if (given.some((value) => value === null)) return false;
  const improper = (parts: number[]) => parts.length === 2 ? [parts[0]!, parts[1]!] : [parts[0]! * parts[2]! + parts[1]!, parts[2]!];
  const [n, d] = improper(given as number[]), [a, b] = improper(answer);
  return d !== 0 && n! * b! === a! * d!;
}

/** Ile okienek ma pole: ułamek 2, liczba mieszana 3, reszta 1. */
export function fieldParts(field: InputField): number {
  return field.kind === 'frac' ? 2 : field.kind === 'mixed' ? 3 : 1;
}

/** Sprawdza jedno pole. values: wartości kolejnych okienek pola. */
export function checkField(field: InputField, values: string[]): FieldResult {
  if (field.kind === 'frac' || field.kind === 'mixed') {
    const parts = (field.answer as number[]).map((expected, index) => parseWholeNumber(values[index] ?? '') === expected);
    const ok = parts.every(Boolean);
    const result: FieldResult = { ok, parts, missingDiacritics: false };
    if (!ok && hasSameValue(field.answer, values)) result.sameValue = true;
    return result;
  }
  if (field.kind === 'dec') {
    const given = parseDecimal(values[0] ?? ''), expected = normalizeDecimal(parseDecimal(field.answer)!);
    const ok = given !== null && given.units === expected.units && given.places === expected.places;
    return { ok, parts: [ok], missingDiacritics: false };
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
