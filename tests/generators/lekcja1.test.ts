import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import { generateInputTask } from '../../src/generators';
import { checkField, type InputTask } from '../../src/generators/input-task';
import { lesson1Checks } from '../../src/generators/ulamki-lekcje/czym-jest-ulamek';
import { fractionWords } from '../../src/lib/fraction-words';
import { barSvg, pieSvg, richText } from '../../src/lib/fraction-pictures';
import CheckTask, { solutionAfterCheck, verdictFor } from '../../src/components/exercise/CheckTask';

// Tabela kontrolna wpisana ręcznie, niezależnie od src/lib/fraction-words.ts (docs/content.md).
const CONTROL: [number, number, string][] = [
  [1, 2, 'jedna druga'], [1, 3, 'jedna trzecia'], [3, 4, 'trzy czwarte'], [2, 5, 'dwie piąte'],
  [5, 8, 'pięć ósmych'], [1, 10, 'jedna dziesiąta'], [7, 10, 'siedem dziesiątych'], [3, 100, 'trzy setne'],
  [12, 100, 'dwanaście setnych'], [13, 100, 'trzynaście setnych'], [14, 100, 'czternaście setnych'],
  [21, 100, 'dwadzieścia jeden setnych'], [22, 100, 'dwadzieścia dwie setne'], [23, 100, 'dwadzieścia trzy setne'],
  [24, 100, 'dwadzieścia cztery setne'], [25, 100, 'dwadzieścia pięć setnych'], [30, 100, 'trzydzieści setnych'],
  [32, 100, 'trzydzieści dwie setne'], [44, 100, 'czterdzieści cztery setne'], [51, 100, 'pięćdziesiąt jeden setnych'],
  [99, 100, 'dziewięćdziesiąt dziewięć setnych'], [4, 9, 'cztery dziewiąte'], [6, 7, 'sześć siódmych'],
  [5, 6, 'pięć szóstych'], [7, 11, 'siedem jedenastych'], [1, 12, 'jedna dwunasta'], [11, 12, 'jedenaście dwunastych'],
  [2, 3, 'dwie trzecie'], [9, 10, 'dziewięć dziesiątych'], [8, 9, 'osiem dziewiątych'], [3, 7, 'trzy siódme'],
];

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const count = (svg: string, pattern: RegExp) => (svg.match(pattern) ?? []).length;
const levels = ['ulamki-l1-1', 'ulamki-l1-2', 'ulamki-l1-3'];
const tasks = (type: string) => Array.from({ length: 1000 }, (_, i) => generateInputTask(type, i + 1));

function correctValues(task: InputTask): string[][] {
  return task.fields.map((field) => field.kind === 'frac' ? field.answer.map(String) : [String(field.answer)]);
}

describe('zapis słowny ułamków', () => {
  it.each(CONTROL)('%i/%i to „%s”', (n, d, words) => {
    expect(fractionWords(n, d)).toBe(words);
  });
});

describe('rysunki', () => {
  it('pasek i koło mają dokładnie d części i p zamalowanych', () => {
    for (let d = 2; d <= 12; d++) for (let p = 0; p <= d; p++) {
      const shaded = Array.from({ length: p }, (_, i) => i);
      for (const svg of [barSvg(d, { shaded }), pieSvg(d, { shaded })]) {
        expect(count(svg, /data-part=/g)).toBe(d);
        expect(count(svg, /data-shaded="1"/g)).toBe(p);
      }
    }
  });
  it('richText zamienia {{a/b}} na ułamek i escapuje HTML', () => {
    expect(richText('{{3/8}} <b>')).toBe('<span class="fr" role="math" aria-label="3 przez 8"><span>3</span><span>8</span></span> &lt;b&gt;');
  });
});

describe.each(levels)('ćwiczenia %s', (type) => {
  const all = tasks(type);
  it('poprawne wartości pól przechodzą sprawdzenie, a odwrócony ułamek nie', () => {
    for (const task of all) {
      task.fields.forEach((field, i) => {
        expect(checkField(field, correctValues(task)[i]!).ok).toBe(true);
        if (field.kind === 'frac' && field.answer[0] !== field.answer[1]) {
          expect(checkField(field, [String(field.answer[1]), String(field.answer[0])]).ok).toBe(false);
        }
      });
    }
  });
  it('każdy krok wskazany przez pole istnieje, w tekstach nie ma „undefined” ani „NaN”', () => {
    for (const task of all) {
      for (const field of task.fields) expect(task.steps[field.step]).toBeDefined();
      const text = JSON.stringify([task.prompt, task.steps, task.hint]);
      expect(text).not.toMatch(/undefined|NaN/);
    }
  });
  it('zadania są różne (co najmniej 30 różnych na 1000)', () => {
    expect(new Set(all.map((task) => task.prompt + (task.picture ?? ''))).size).toBeGreaterThanOrEqual(30);
  });
});

describe('treść ćwiczeń liczona w teście', () => {
  it('poziom 1: ułamek = zamalowane / wszystkie części z rysunku', () => {
    for (const task of tasks('ulamki-l1-1')) {
      const d = count(task.picture!, /data-part=/g), p = count(task.picture!, /data-shaded="1"/g);
      expect(p).toBeGreaterThanOrEqual(1);
      expect(p).toBeLessThan(d);
      expect(task.fields.find((f) => f.kind === 'frac')!.answer).toEqual([p, d]);
      expect(d).toBeLessThanOrEqual(10);
    }
  });
  it('poziom 2: zapis cyframi zgadza się z tabelą kontrolną tam, gdzie się pokrywa, mianownik 2–10 albo 100', () => {
    for (const task of tasks('ulamki-l1-2')) {
      const nums = task.fields.filter((f) => f.kind === 'num');
      if (nums.length === 2) {
        const [n, d] = nums.map((f) => f.answer as number);
        expect(d === 100 || (d! >= 2 && d! <= 10)).toBe(true);
        const control = CONTROL.find(([cn, cd]) => cn === n && cd === d);
        if (control) expect(task.prompt).toBe(`Zapisz cyframi: ${control[2]}.`);
      } else {
        const match = task.prompt.match(/\{\{(\d+)\/(\d+)\}\}/)!;
        const control = CONTROL.find(([cn, cd]) => cn === Number(match[1]) && cd === Number(match[2]));
        if (control) expect(task.fields.map((f) => f.answer).join(' ')).toBe(control[2]);
      }
    }
  });
  it('poziom 3: wynik nieskracalny, zostało = wszystkie − zjedzone/zamalowane', () => {
    for (const task of tasks('ulamki-l1-3')) {
      const frac = task.fields.find((f) => f.kind === 'frac');
      if (frac) expect(gcd(frac.answer[0], frac.answer[1])).toBe(1);
      if (task.picture) {
        const d = count(task.picture, /data-part=/g), p = count(task.picture, /data-shaded="1"/g);
        expect(frac!.answer).toEqual([d - p, d]);
      }
      const eaten = task.prompt.match(/na (\d+) równ(?:ych kawałków|e kawałki)\. Zjedzono (\d+)/);
      if (eaten) expect(frac!.answer).toEqual([Number(eaten[1]) - Number(eaten[2]), Number(eaten[1])]);
    }
  });
  it('poziom 3: wszystkie trzy formy występują', () => {
    const prompts = tasks('ulamki-l1-3').map((t) => t.prompt);
    expect(prompts.some((p) => p.startsWith('Jaka część figury NIE'))).toBe(true);
    expect(prompts.some((p) => p.startsWith('Zapisz jako ułamek'))).toBe(true);
    expect(prompts.some((p) => p.startsWith('Zapisz jako dzielenie'))).toBe(true);
    expect(prompts.some((p) => p.includes('Zjedzono'))).toBe(true);
  });
});

describe('sprawdzanie pól', () => {
  it('słowa bez polskich znaków są uznane z przypomnieniem', () => {
    const field = { kind: 'text' as const, label: 'x', answer: 'dwadzieścia dwie', step: 0 };
    expect(checkField(field, ['dwadziescia  dwie'])).toEqual({ ok: true, parts: [true], missingDiacritics: true });
    expect(checkField(field, ['Dwadzieścia dwie']).missingDiacritics).toBe(false);
    expect(checkField(field, ['dwadzieścia dwa']).ok).toBe(false);
  });
  it('liczba z literą albo pusta jest zła', () => {
    const field = { kind: 'num' as const, label: 'x', answer: 8, step: 0 };
    expect(checkField(field, ['8a']).ok).toBe(false);
    expect(checkField(field, ['']).ok).toBe(false);
    expect(checkField(field, [' 8 ']).ok).toBe(true);
  });
  it('„Sprawdź się” renderuje pola, „Sprawdź” i „Sprawdź rozwiązanie”', () => {
    const html = renderToStaticMarkup(createElement(CheckTask, { task: lesson1Checks[0]! }));
    expect(count(html, /<input/g)).toBe(4);
    expect(html).toContain('>Sprawdź</button>');
    expect(html).toContain('>Sprawdź rozwiązanie</button>');
  });
});

// Formy mianownika przepisane osobno z docs/content.md; reguła zapisana inaczej niż w kodzie (jawne zbiory liczb).
const FORMS: Record<number, [string, string, string]> = {
  2: ['druga', 'drugie', 'drugich'], 3: ['trzecia', 'trzecie', 'trzecich'], 4: ['czwarta', 'czwarte', 'czwartych'],
  5: ['piąta', 'piąte', 'piątych'], 6: ['szósta', 'szóste', 'szóstych'], 7: ['siódma', 'siódme', 'siódmych'],
  8: ['ósma', 'ósme', 'ósmych'], 9: ['dziewiąta', 'dziewiąte', 'dziewiątych'], 10: ['dziesiąta', 'dziesiąte', 'dziesiątych'],
  11: ['jedenasta', 'jedenaste', 'jedenastych'], 12: ['dwunasta', 'dwunaste', 'dwunastych'], 100: ['setna', 'setne', 'setnych'],
};
const PLURAL_NUMERATORS = new Set([2, 3, 4, 22, 23, 24, 32, 33, 34, 42, 43, 44, 52, 53, 54, 62, 63, 64, 72, 73, 74, 82, 83, 84, 92, 93, 94]);

describe('zapis słowny: wszystkie pary', () => {
  it('każda para p < d ma właściwą formę mianownika, a licznik 2 na końcu to „dwie”', () => {
    for (const d of Object.keys(FORMS).map(Number)) for (let p = 1; p < d; p++) {
      const words = fractionWords(p, d);
      const expected = p === 1 ? FORMS[d]![0] : PLURAL_NUMERATORS.has(p) ? FORMS[d]![1] : FORMS[d]![2];
      expect(words.endsWith(` ${expected}`)).toBe(true);
      if (p % 10 === 2 && p !== 12) expect(words).toMatch(/(^| )dwie /);
      if (p === 1) expect(words.startsWith('jedna ')).toBe(true);
    }
  });
});

describe('pola liczone niezależnie', () => {
  it('poziom 1: „Wszystkich części” i „Zamalowanych części” zgadzają się z rysunkiem', () => {
    for (const task of tasks('ulamki-l1-1')) {
      const d = count(task.picture!, /data-part=/g), p = count(task.picture!, /data-shaded="1"/g);
      expect(task.fields.map((f) => f.answer)).toEqual([d, p, [p, d]]);
    }
  });
  it('poziom 3: pola odczytane z rysunku albo z treści zadania', () => {
    for (const task of tasks('ulamki-l1-3')) {
      const answers = task.fields.map((f) => f.answer);
      const asFraction = task.prompt.match(/^Zapisz jako ułamek: (\d+) : (\d+)$/);
      const asDivision = task.prompt.match(/^Zapisz jako dzielenie: \{\{(\d+)\/(\d+)\}\}$/);
      const eaten = task.prompt.match(/na (\d+) równ(?:ych kawałków|e kawałki)\. Zjedzono (\d+)/);
      if (asFraction) expect(answers).toEqual([[Number(asFraction[1]), Number(asFraction[2])]]);
      else if (asDivision) expect(answers).toEqual([Number(asDivision[1]), Number(asDivision[2])]);
      else if (eaten) { const d = Number(eaten[1]), q = d - Number(eaten[2]); expect(answers).toEqual([d, q, [q, d]]); }
      else {
        const d = count(task.picture!, /data-part=/g), q = d - count(task.picture!, /data-shaded="1"/g);
        expect(answers).toEqual([d, q, [q, d]]);
      }
    }
  });
});

describe('CheckTask: przejścia po „Sprawdź”', () => {
  it('ocena całości', () => {
    expect(verdictFor([true, true])).toEqual({ kind: 'all' });
    expect(verdictFor([false, false])).toEqual({ kind: 'none' });
    expect(verdictFor([true, false, true])).toEqual({ kind: 'some', good: 2, total: 3 });
  });
  it('po otwartym rozwiązaniu: część dobrze pokazuje kroki z błędem, wszystko źle chowa kroki (review 4d)', () => {
    expect(solutionAfterCheck({ kind: 'some', good: 1, total: 2 })).toBe('errors');
    expect(solutionAfterCheck({ kind: 'none' })).toBe('none');
    expect(solutionAfterCheck({ kind: 'all' })).toBe('none');
  });
});
