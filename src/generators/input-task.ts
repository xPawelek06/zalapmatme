// Zadanie z polami do wpisania (od lekcji 1 działu Ułamki, makieta docs/mockups/ulamki-lekcja-1.html).
// Teksty (prompt, steps, hint) mogą zawierać ułamki w zapisie „{{3/8}}” (patrz richText).

import { isReduced, parseExpression, sameExpression } from '../lib/algebra';
import { joinThousands, normalizeDecimal, parseDecimal } from '../lib/decimal';

export type InputField =
  /** almost: typowa pomyłka z własnym komunikatem zamiast zwykłego „źle” */
  | { kind: 'num'; label: string; answer: number; step: number; almost?: { value: number; note: string } }
  /** denominators: przy dobrej wartości uznany każdy z tych mianowników, np. 9/10 i 90/100 */
  | { kind: 'frac'; label: string; answer: [number, number]; step: number; denominators?: number[] }
  /** liczba całkowita, która może być ujemna */
  | { kind: 'int'; label: string; answer: number; step: number }
  /** potęga: [podstawa, wykładnik]; baseFixed: polecenie podaje podstawę, bez tego 4^3 i 2^6 są tak samo dobre */
  | { kind: 'power'; label: string; answer: [number, number]; step: number; baseFixed?: true }
  /** pierwiastek: [liczba przed znakiem, liczba pod znakiem]; cube: pierwiastek sześcienny */
  | { kind: 'root'; label: string; answer: [number, number]; step: number; cube?: true }
  /** notacja wykładnicza a · 10^k: [a z przecinkiem, k] */
  | { kind: 'sci'; label: string; answer: [string, number]; step: number }
  | { kind: 'text'; label: string; answer: string; step: number }
  /** liczba mieszana: [część całkowita, licznik, mianownik]; maybeWhole: wynik może nie mieć całości (wtedy 0) */
  | { kind: 'mixed'; label: string; answer: [number, number, number]; step: number; maybeWhole?: true }
  /** ułamek dziesiętny, odpowiedź z przecinkiem, np. „0,75” (0,750 i 0.75 też uznane) */
  | { kind: 'dec'; label: string; answer: string; step: number }
  /** wyrażenie algebraiczne, np. „3x − 5y + 2”, wyrazy w dowolnej kolejności. Domyślnie po redukcji,
      open: wystarczy bez nawiasów. short: pole na jeden wyraz. almost: typowa pomyłka z własnym komunikatem */
  | { kind: 'expr'; label: string; answer: string; step: number; open?: true; short?: true; almost?: { value: string; note: string } }
  /** wybór jednej z odpowiedzi przyciskiem */
  | { kind: 'choice'; label: string; options: string[]; answer: string; step: number };

/** line: zapis na tym etapie, może mieć kolorowe ramki „[k1|3x]” i ułamki w kolorach „{{*3/4}}” (lib/marks.ts).
    Zadanie z takimi krokami przeklikuje się po kolei. picture: rysunek (HTML), widać go przy bieżącym kroku. */
export interface InputStep { label: string; text: string; line?: string; picture?: string }

/** Kroki z krótkiego zapisu [tytuł, wyjaśnienie, zapis, rysunek]. */
export const play = (...list: [string, string, string?, string?][]): InputStep[] =>
  list.map(([label, text, line, picture]) => ({ label, text, ...(line ? { line } : {}), ...(picture ? { picture } : {}) }));

export interface InputTask {
  type: string;
  seed: number;
  /** „\n” przenosi liczbę z polecenia do nowej linii */
  prompt: string;
  /** SVG rysunku (pasek, koło), jeśli zadanie go ma */
  picture?: string;
  /** układ pól: „row” obok siebie, „division” jako [ ] : [ ], „compare” jako ułamek, znak, ułamek w jednym rzędzie */
  layout?: 'row' | 'division' | 'compare';
  fields: InputField[];
  steps: InputStep[];
  hint: string;
  /** polecenie z kolorowymi ramkami, pokazane dopiero z rozwiązaniem */
  markedPrompt?: string;
  /** numery pól, których odpowiedzi można wpisać w dowolnej kolejności */
  anyOrder?: number[];
  /** podpowiedź pokazujesz tylko, gdy w tym polu jest błąd */
  hintField?: number;
}

export type InputGenerator = (seed: number) => InputTask;

/** Porównanie słów: bez wielkości liter, nadmiarowych spacji i polskich znaków. */
export function normalizeWords(value: string): string {
  return value.toLowerCase().trim().replace(/\s+/g, ' ').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
}

export function parseWholeNumber(value: string): number | null {
  const trimmed = joinThousands(value);
  return /^\d{1,9}$/.test(trimmed) ? Number(trimmed) : null;
}

/** Liczba całkowita z minusem w dowolnym zapisie: „−8”, „-8”, „– 8”. */
export function parseInteger(value: string): number | null {
  const match = value.trim().match(/^([-−–]?)\s*(.+)$/), whole = match && parseWholeNumber(match[2]!);
  return whole === null ? null : match![1] && whole !== 0 ? -whole : whole;
}

export interface FieldResult { ok: boolean; parts: boolean[]; missingDiacritics: boolean;
  /** podpowiedź przy przypadkowych znakach (funkcja unreadable) */
  unreadable?: string;
  /** komunikat o typowej pomyłce (pole `almost` w InputField) */
  note?: string;
  /** zła postać, ale dobra wartość, np. 6/8 zamiast 3/4 */
  sameValue?: true }

/** Czy wpisany ułamek albo liczba mieszana ma tę samą wartość co odpowiedź (mnożenie na krzyż, bez floatów). */
function hasSameValue(answer: number[], given: (number | null)[]): boolean {
  if (given.some((value) => value === null)) return false;
  const improper = (parts: number[]) => parts.length === 2 ? [parts[0]!, parts[1]!] : [parts[0]! * parts[2]! + parts[1]!, parts[2]!];
  const [n, d] = improper(given as number[]), [a, b] = improper(answer);
  return d !== 0 && n! * b! === a! * d!;
}

/** Nazwy okienek pola, gdy ma ich więcej niż jedno. */
const PART_NAMES: Partial<Record<InputField['kind'], string[]>> = {
  frac: ['licznik', 'mianownik'],
  mixed: ['całości', 'licznik', 'mianownik'],
  power: ['podstawa', 'wykładnik'],
  root: ['liczba przed pierwiastkiem', 'liczba pod pierwiastkiem'],
  sci: ['pierwsza liczba', 'wykładnik'],
};
export const partNames = (field: InputField): string[] => PART_NAMES[field.kind] ?? [];

/** Ile okienek ma pole: ułamek 2, liczba mieszana 3, potęga 2, zwykła liczba 1. */
export function fieldParts(field: InputField): number {
  return partNames(field).length || 1;
}

/** Liczba a · 10^k bez zer na końcu a, żeby 45 · 10^3 i 4,5 · 10^4 dało się porównać. */
function scientificValue(text: string, exponent: number | null): string | null {
  const value = parseDecimal(text);
  if (value === null || exponent === null || value.units === 0) return null;
  let { units } = value, power = exponent - value.places;
  while (units % 10 === 0) { units /= 10; power++; }
  return `${units}e${power}`;
}

function checkPair(field: Extract<InputField, { kind: 'power' | 'root' | 'sci' }>, values: string[]): FieldResult {
  const [first = '', second = ''] = values;
  let parts: boolean[], sameValue: boolean;
  if (field.kind === 'sci') {
    const exponent = parseInteger(second);
    const expected = scientificValue(...field.answer), given = scientificValue(first, exponent);
    const a = parseDecimal(first), b = parseDecimal(field.answer[0])!;
    parts = [a !== null && a.units === b.units && a.places === b.places, exponent === field.answer[1]];
    sameValue = given !== null && given === expected;
  } else {
    // Puste miejsce przed pierwiastkiem znaczy 1: √72 to 1√72.
    const a = field.kind === 'root' && first.trim() === '' && second.trim() !== '' ? 1 : parseWholeNumber(first), b = parseWholeNumber(second);
    parts = [a === field.answer[0], b === field.answer[1]];
    const value = (x: number, y: number) => field.kind === 'power' ? BigInt(x) ** BigInt(y) : BigInt(x) ** (field.cube ? 3n : 2n) * BigInt(y);
    sameValue = a !== null && b !== null && (field.kind === 'root' || b <= 1000) && value(a, b) === value(...field.answer);
  }
  if (field.kind === 'power' && !field.baseFixed && sameValue && parseWholeNumber(second)! > 1) parts = [true, true];
  const ok = parts.every(Boolean), result: FieldResult = { ok, parts, missingDiacritics: false };
  if (!ok && sameValue) result.sameValue = true;
  return result;
}

function checkExpression(field: Extract<InputField, { kind: 'expr' }>, text: string): FieldResult {
  const given = parseExpression(text), same = (answer: string) => !!given && sameExpression(given.terms, parseExpression(answer)!.terms);
  const value = same(field.answer), ok = value && !given!.brackets && (!!field.open || isReduced(given!.terms));
  return { ok, parts: [ok], missingDiacritics: false, ...(value && !ok ? { sameValue: true as const } : {}), ...(!value && field.almost && same(field.almost.value) ? { note: field.almost.note } : {}) };
}

/** Sprawdza jedno pole. values: wartości kolejnych okienek pola. */
export function checkField(field: InputField, values: string[]): FieldResult {
  if (field.kind === 'frac' || field.kind === 'mixed') {
    const given = field.answer.map((_, index) => {
      const text = values[index] ?? '';
      // Puste okienko całości w liczbie mieszanej znaczy 0.
      return field.kind === 'mixed' && index === 0 && text.trim() === '' ? 0 : parseWholeNumber(text);
    });
    const parts = field.answer.map((expected, index) => given[index] === expected);
    const ok = parts.every(Boolean), sameValue = !ok && hasSameValue(field.answer, given);
    if (sameValue && field.kind === 'frac' && field.denominators?.includes(given[1]!)) return { ok: true, parts: [true, true], missingDiacritics: false };
    const result: FieldResult = { ok, parts, missingDiacritics: false };
    if (sameValue) result.sameValue = true;
    return result;
  }
  if (field.kind === 'power' || field.kind === 'root' || field.kind === 'sci') return checkPair(field, values);
  if (field.kind === 'expr') return checkExpression(field, values[0] ?? '');
  if (field.kind === 'int') {
    const ok = parseInteger(values[0] ?? '') === field.answer;
    return { ok, parts: [ok], missingDiacritics: false };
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
    const given = parseWholeNumber(values[0] ?? '');
    const ok = given === field.answer;
    return { ok, parts: [ok], missingDiacritics: false, ...(!ok && given !== null && given === field.almost?.value ? { note: field.almost.note } : {}) };
  }
  const given = values[0] ?? '';
  const ok = normalizeWords(given) === normalizeWords(field.answer);
  const exact = given.toLowerCase().trim().replace(/\s+/g, ' ') === field.answer;
  return { ok, parts: [ok], missingDiacritics: ok && !exact };
}

/**
 * Sprawdza wszystkie pola. missing: pola, których odpowiedzi uczeń nie podał (przy dowolnej kolejności
 * to nie zawsze te okienka, które są czerwone).
 */
export function checkFields(task: InputTask, values: string[][]): { results: FieldResult[]; missing: Set<number> } {
  const results = task.fields.map((field, index) => checkField(field, values[index] ?? []));
  const group = task.anyOrder ?? [], left = new Set(group), waiting: number[] = [];
  for (const box of group) {
    const hit = [box, ...left].find((index) => left.has(index) && checkField(task.fields[index]!, values[box] ?? []).ok);
    if (hit === undefined) waiting.push(box);
    else { left.delete(hit); results[box] = checkField(task.fields[hit]!, values[box] ?? []); }
  }
  for (const box of waiting) {
    const own = values[box] ?? [], tries = [...left].map((index) => checkField(task.fields[index]!, own));
    const twice = group.some((index) => !left.has(index) && checkField(task.fields[index]!, own).ok);
    results[box] = tries.find(({ note, sameValue }) => note || sameValue) ?? { ok: false, parts: [false], missingDiacritics: false, ...(twice ? { note: 'Ten wyraz jest już wpisany w innym okienku.' } : {}) };
  }
  const missing = new Set(task.fields.flatMap((_, index) => (group.includes(index) ? left.has(index) : !results[index]!.ok) ? [index] : []));
  return { results, missing };
}

/** Przypadkowe znaki zamiast odpowiedzi („ds” zamiast „38x + 6”). Wtedy podpowiadamy zapis, a nie „źle”. */
export function unreadable(task: InputTask, index: number, text: string): string | null {
  const field = task.fields[index]!;
  if (text.trim() === '') return null;
  if (field.kind === 'int') return parseInteger(text) === null ? 'Nie rozumiem tego zapisu. Wpisz liczbę cyframi.' : null;
  if (field.kind === 'dec') return /^\s*[,.]\s*\d+\s*$/.test(text) ? 'Przed przecinkiem brakuje cyfry. Gdy nie ma całości, wpisz tam 0.' : null;
  if (field.kind !== 'expr') return null;
  const lettersIn = (source: string) => [...new Set(source.toLowerCase().match(/[a-z]/g) ?? [])];
  const allowed = [...new Set(task.fields.flatMap((one) => one.kind === 'expr' ? lettersIn(one.answer) : []))].sort();
  if (parseExpression(text) && lettersIn(text).every((letter) => allowed.includes(letter))) return null;
  const letters = allowed.length === 0 ? '' : allowed.length === 1 ? `, litery ${allowed[0]}` : `, liter ${allowed.slice(0, -1).join(', ')} i ${allowed.at(-1)}`;
  return `Nie rozumiem tego zapisu. Użyj cyfr${letters} i znaków działań.`;
}
