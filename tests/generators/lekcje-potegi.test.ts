// Lekcje 1–10 działu „Potęgi i pierwiastki”. Test ma własny kalkulator i liczy z tekstów, które widzi uczeń:
// z polecenia, z kroków, z podpowiedzi i z treści stron. Nie korzysta z funkcji liczących z src/.
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import CheckTask, { partsNote } from '../../src/components/exercise/CheckTask';
import { generateInputTask } from '../../src/generators';
import { checkField, type InputField, type InputTask } from '../../src/generators/input-task';
import { check as check1 } from '../../src/generators/potegi-lekcje/wykladnik-naturalny';
import { check as check2 } from '../../src/generators/potegi-lekcje/iloczyn-i-iloraz';
import { check as check3 } from '../../src/generators/potegi-lekcje/potegowanie-potegi';
import { check as check4 } from '../../src/generators/potegi-lekcje/potegowanie-iloczynu';
import { check as check5 } from '../../src/generators/potegi-lekcje/dzialania-na-potegach';
import { check as check6 } from '../../src/generators/potegi-lekcje/notacja-wykladnicza';
import { check as check7 } from '../../src/generators/potegi-lekcje/pierwiastki';
import { check as check8 } from '../../src/generators/potegi-lekcje/dzialania-na-pierwiastkach';
import { check as check9 } from '../../src/generators/potegi-lekcje/potegi-i-pierwiastki';
import { check as check10 } from '../../src/generators/potegi-lekcje/powtorzenie';
import { richText } from '../../src/lib/fraction-pictures';

const TYPES = Array.from({ length: 10 }, (_, i) => [1, 2, 3].map((level) => `potegi-l${i + 1}-${level}`)).flat();
const CHECKS = [check1, check2, check3, check4, check5, check6, check7, check8, check9, check10];
const cache = new Map<string, InputTask[]>();
function tasks(type: string): InputTask[] {
  if (!cache.has(type)) cache.set(type, Array.from({ length: 1000 }, (_, i) => generateInputTask(type, i + 1)));
  return cache.get(type)!;
}

/** Kalkulator: + − · :, potęgi, pierwiastki, ułamki {{2 1/3}}, przecinki, nawiasy, spacje w tysiącach. Logarytm chroni przed ogromnymi liczbami. */
function calculate(source: string): number {
  const text = source.replace(/ /g, '').replace(/ /g, '_');
  let at = 0;
  const skip = () => { while (text[at] === '_') at++; };
  const eat = (char: string) => { skip(); if (text[at] !== char) return false; at++; return true; };
  const sum = (): number => {
    let value = term();
    for (;;) { if (eat('+')) value += term(); else if (eat('−')) value -= term(); else return value; }
  };
  const term = (): number => {
    let value = unary();
    for (;;) { if (eat('·')) value *= unary(); else if (eat(':')) value /= unary(); else return value; }
  };
  const unary = (): number => (eat('−') ? -unary() : implicit());
  /** 6√2: liczba tuż przed pierwiastkiem to mnożenie. */
  const implicit = (): number => {
    const value = power();
    return text[at] === '√' || text[at] === '∛' ? value * power() : value;
  };
  const power = (): number => {
    const base = atom();
    if (text[at] !== '^') return base;
    at++;
    const match = text.slice(at).match(/^−?\d+/);
    if (!match) throw new Error(`Zły wykładnik: ${source}`);
    at += match[0].length;
    return base ** Number(match[0].replace('−', '-'));
  };
  const atom = (): number => {
    skip();
    if (text[at] === '(') { at++; const value = sum(); if (!eat(')')) throw new Error(`Brak nawiasu: ${source}`); return value; }
    if (text[at] === '√' || text[at] === '∛') {
      const cube = text[at] === '∛'; at++;
      let inside: number;
      if (text[at] === '[') { at++; inside = sum(); if (!eat(']')) throw new Error(`Brak nawiasu: ${source}`); } else inside = atom();
      return cube ? Math.cbrt(inside) : Math.sqrt(inside);
    }
    const fraction = text.slice(at).match(/^\{\{(?:(\d+)_)?(\d+)\/(\d+)\}\}/);
    if (fraction) { at += fraction[0].length; return Number(fraction[1] ?? 0) + Number(fraction[2]) / Number(fraction[3]); }
    const number = text.slice(at).match(/^\d+(?:,\d+)?/);
    if (!number) throw new Error(`Nie umiem policzyć: ${source}`);
    at += number[0].length;
    return Number(number[0].replace(',', '.'));
  };
  const value = sum(); skip();
  if (at !== text.length) throw new Error(`Nie umiem policzyć do końca: ${source} (od „${text.slice(at)}”)`);
  return value;
}
const equal = (a: number, b: number) => a === b || Math.abs(a - b) <= 1e-9 * Math.max(Math.abs(a), Math.abs(b));

// Zapis liczb i działań w tekście. Równość: co najmniej dwie strony rozdzielone = < >.
const NUMBER = String.raw`(?:\{\{(?:\d+ )?\d+\/\d+\}\}|\d+(?: \d{3})*(?:,\d+)?)`;
const SIGNS = String.raw`(?:[(\[√∛−]|${NUMBER})(?:[()\[\]√∛^−]|${NUMBER}| [·:+−] )*`;
const RELATION = new RegExp(`(?<![\\p{L}\\d□,^])${SIGNS}(?: [=<>] ${SIGNS})+(?![\\p{L}^□])`, 'gu');

/** „(tekst 3 = 3)” łapie nawias z prozy. Zdejmuje niesparowane nawiasy z brzegów. */
function balanced(expression: string): string {
  let text = expression.trim();
  const count = (char: string) => text.split(char).length - 1;
  while (count(')') > count('(') && text.endsWith(')')) text = text.slice(0, -1);
  while (count('(') > count(')') && text.startsWith('(')) text = text.slice(1);
  return text;
}

function checkRelations(text: string, context: string): number {
  let count = 0;
  const withoutRest = text.replace(/(\d+) : (\d+) = (\d+) reszta (\d+)/g, (sentence, a: string, b: string, whole: string, rest: string) => {
    expect(Number(whole) * Number(b) + Number(rest), sentence).toBe(Number(a));
    expect(Number(rest), sentence).toBeLessThan(Number(b));
    return '';
  });
  for (const [relation] of withoutRest.matchAll(RELATION)) {
    const parts = relation.split(/ ([=<>]) /);
    for (let i = 1; i < parts.length; i += 2) {
      const [a, b] = [calculate(balanced(parts[i - 1]!)), calculate(balanced(parts[i + 1]!))];
      const holds = parts[i] === '=' ? equal(a, b) : parts[i] === '<' ? a < b && !equal(a, b) : a > b && !equal(a, b);
      expect({ relation, context, holds }).toEqual({ relation, context, holds: true });
      count++;
    }
  }
  return count;
}

function fieldValue(field: InputField): number {
  switch (field.kind) {
    case 'num': case 'int': return field.answer;
    case 'dec': return Number(field.answer.replace(',', '.'));
    case 'frac': return field.answer[0] / field.answer[1];
    case 'mixed': return field.answer[0] + field.answer[1] / field.answer[2];
    case 'power': return field.answer[0] ** field.answer[1];
    case 'root': return field.answer[0] * (field.cube ? Math.cbrt : Math.sqrt)(field.answer[1]);
    case 'sci': return Number(`${field.answer[0].replace(',', '.')}e${field.answer[1]}`);
    default: throw new Error(`Pole ${field.kind} nie ma wartości`);
  }
}
const typed = (field: InputField) => (Array.isArray(field.answer) ? field.answer.map(String) : [String(field.answer)]);
const allText = (task: InputTask) => [task.prompt, ...task.steps.flatMap(({ label, text }) => [label, text]), task.hint];

describe('kalkulator testu', () => {
  it('liczy znane przykłady', () => {
    const cases: [string, number][] = [['−3^2', -9], ['(−3)^2', 9], ['(2^3)^2', 64], ['2 · 3^2 − 4 : 2', 16], ['√[9 + 16]', 5], ['√9 + √16', 7], ['3√2 · 3√2', 18], ['(3√2)^2', 18],
      ['∛[−8]', -2], ['√[{{9/16}}]', 0.75], ['({{2 1/2}})^2', 6.25], ['4,5 · 10^−2', 0.045], ['45 000', 45000], ['8 : 2 · 4', 16], ['√[2^6 · 3^2]', 24]];
    for (const [text, value] of cases) expect(equal(calculate(text), value), `${text} = ${calculate(text)}`).toBe(true);
  });
  it('wykrywa fałszywą równość i nierówność', () => {
    for (const text of ['Wychodzi 2^3 · 2^4 = 2^12.', '√50 = 5√3, więc koniec', 'bo 3 < √8 < 4', '(−2)^2 = −4']) expect(() => checkRelations(text, ''), text).toThrow();
    expect(checkRelations('Tak (bo 2 · 2 = 4), więc √4 = 2.', '')).toBe(2);
  });
});

describe('każde zadanie', () => {
  it.each(TYPES)('%s: równości prawdziwe, pola uznają odpowiedź, teksty poprawne', (type) => {
    const prompts = new Set<string>();
    let relations = 0;
    for (const task of tasks(type)) {
      expect(task.type).toBe(type);
      expect(generateInputTask(type, task.seed)).toEqual(task);
      prompts.add(task.prompt);
      for (const text of allText(task)) {
        if (!text.includes('□')) relations += checkRelations(text, task.prompt);
        expect(text, task.prompt).not.toMatch(/undefined|NaN|Infinity|\$|\\|[–—]| - | -\d|\.\.|  /);
        // Dwukropek przy liczbie wygląda jak dzielenie (Paweł 2026-12-12).
        expect(text, task.prompt).not.toMatch(/\d: /);
        expect(text, task.prompt).not.toMatch(/\d razy \d|zauważ|należy|zatem|wobec tego/i);
        expect(richText(text), task.prompt).not.toMatch(/\{\{|\}\}|\^|[√∛]\[/);
      }
      for (const { text } of task.steps) expect(text, task.prompt).toMatch(/\d/);
      for (const field of task.fields) {
        expect(field.step).toBeLessThan(task.steps.length);
        expect(checkField(field, typed(field)), task.prompt).toMatchObject({ ok: true });
        if (field.kind === 'num') expect(field.answer, task.prompt).toBeGreaterThanOrEqual(0);
        if (field.kind === 'choice') expect(field.options).toContain(field.answer);
      }
    }
    expect(prompts.size, 'za mało różnych zadań').toBeGreaterThan(['potegi-l7-1', 'potegi-l4-2', 'potegi-l9-1', 'potegi-l1-2'].includes(type) ? 30 : 50);
    expect(relations).toBeGreaterThan(1000);
  });

  it('„Oblicz / Zapisz …: działanie”: wynik policzony z polecenia zgadza się z polem', () => {
    const seen: Record<string, number> = {};
    for (const type of TYPES) for (const task of tasks(type)) {
      const match = task.prompt.match(/^Zapisz (.+) jako potęgę liczby \d+\.$/) ?? task.prompt.match(/^(?:Oblicz|Zapisz[^:]*|Wyłącz[^:]*): (.+?)\.(?: \p{Lu}.*)?$/u);
      if (!match) continue;
      seen[type] = (seen[type] ?? 0) + 1;
      expect(task.fields).toHaveLength(1);
      expect(equal(calculate(match[1]!), fieldValue(task.fields[0]!)), `${task.prompt} → ${fieldValue(task.fields[0]!)}`).toBe(true);
    }
    const always = ['l1-1', 'l1-2', 'l1-3', 'l2-1', 'l2-2', 'l3-1', 'l3-2', 'l3-3', 'l4-1', 'l4-2', 'l5-1', 'l5-2', 'l5-3', 'l6-1', 'l6-2', 'l7-1', 'l7-2', 'l8-1', 'l9-1', 'l9-2'];
    for (const type of always) expect(seen[`potegi-${type}`], type).toBe(1000);
    for (const type of ['l2-3', 'l4-3', 'l6-3', 'l8-2', 'l8-3', 'l9-3']) expect(seen[`potegi-${type}`], type).toBeGreaterThan(300);
  });

  it('pozostałe polecenia', () => {
    const seen = { box: 0, product: 0, between: 0, sign: 0, under: 0, square: 0, cube: 0, light: 0, paper: 0 };
    for (const type of TYPES) for (const task of tasks(type)) {
      const { prompt, fields } = task, values = () => fields.map(fieldValue);
      if (prompt.includes('□')) {
        seen.box++;
        const [left, right] = prompt.split('? ')[1]!.replace('□', String(fields[0]!.answer)).split(' = ');
        expect(equal(calculate(left!), calculate(right!)), prompt).toBe(true);
      } else if (prompt.includes('jako iloczyn potęg liczb')) {
        seen.product++;
        const [, power, a, b] = prompt.match(/^Zapisz (.+) jako iloczyn potęg liczb (\d+) i (\d+)\./)!;
        expect(equal(calculate(power!), Number(a) ** values()[0]! * Number(b) ** values()[1]!), prompt).toBe(true);
      } else if (prompt.startsWith('Między')) {
        seen.between++;
        const root = calculate(prompt.match(/[√∛]\d+/)![0]), [low, high] = values() as [number, number];
        expect(high - low).toBe(1);
        expect(low < root && root < high, prompt).toBe(true);
      } else if (prompt.startsWith('Wstaw znak')) {
        seen.sign++;
        const [a, b] = prompt.slice('Wstaw znak: '.length, -1).split(' … ').map(calculate) as [number, number];
        expect(fields[0]!.answer, prompt).toBe(equal(a, b) ? '=' : a < b ? '<' : '>');
      } else if (prompt.startsWith('Włącz')) {
        seen.under++;
        expect(equal(Math.sqrt(values()[0]!), calculate(prompt.match(/: (\S+)\. /)![1]!)), prompt).toBe(true);
      } else if (prompt.startsWith('Pole kwadratu')) {
        seen.square++;
        expect(equal(4 * Math.sqrt(Number(prompt.match(/\d+/)![0])), values()[0]!), prompt).toBe(true);
      } else if (prompt.startsWith('Objętość')) {
        seen.cube++;
        expect(equal(6 * Math.cbrt(Number(prompt.match(/\d+/)![0])) ** 2, values()[0]!), prompt).toBe(true);
      } else if (prompt.startsWith('Światło')) {
        seen.light++;
        expect(equal(3e5 * Number(prompt.match(/ciągu (\d+) sekund/)![1]), values()[0]!), prompt).toBe(true);
      } else if (prompt.startsWith('Kartka')) {
        seen.paper++;
        expect(equal(1.1e-4 * Number(prompt.match(/stos (\d+)/)![1]), values()[0]!), prompt).toBe(true);
      }
    }
    for (const [name, count] of Object.entries(seen)) expect(count, name).toBeGreaterThan(60);
  });
});

describe('postać wyniku', () => {
  it('pod pierwiastkiem zostaje najmniejsza liczba, notacja wykładnicza ma pierwszą liczbę od 1 do 10', () => {
    for (const type of TYPES) for (const task of tasks(type)) for (const field of task.fields) {
      if (field.kind === 'root') {
        const degree = field.cube ? 3 : 2;
        for (let k = 2; k ** degree <= field.answer[1]; k++) expect(field.answer[1] % k ** degree, task.prompt).not.toBe(0);
        expect(field.answer[0], task.prompt).toBeGreaterThan(0);
      }
      if (field.kind === 'sci') { const first = fieldValue({ ...field, answer: [field.answer[0], 0] }); expect(first >= 1 && first < 10, task.prompt).toBe(true); }
      if (field.kind === 'power') expect(field.answer[1], task.prompt).toBeGreaterThan(1);
    }
  });

  it('potęga: inna podstawa uznana, chyba że polecenie ją podaje', () => {
    const free = { kind: 'power' as const, label: 'x', answer: [4, 3] as [number, number], step: 0 }, fixed = { ...free, answer: [2, 6] as [number, number], baseFixed: true as const };
    expect(checkField(free, ['2', '6'])).toMatchObject({ ok: true, parts: [true, true] });
    expect(checkField(free, ['64', '1']).ok).toBe(false);
    expect(checkField(fixed, ['4', '3'])).toMatchObject({ ok: false, sameValue: true });
    expect(partsNote(checkField(free, ['4', '5']), free)).toBe('Podstawa dobrze, wykładnik źle.');
    for (const type of TYPES) for (const task of tasks(type)) for (const field of task.fields) {
      if (field.kind === 'power') expect(Boolean(field.baseFixed), task.prompt).toBe(task.prompt.includes('jako potęgę liczby'));
    }
  });

  it('liczba ujemna, pierwiastek i notacja wykładnicza: wszystkie poprawne zapisy', () => {
    const int = { kind: 'int' as const, label: 'x', answer: -81, step: 0 };
    for (const good of ['-81', '−81', '–81', ' - 81 ']) expect(checkField(int, [good]).ok, good).toBe(true);
    for (const bad of ['81', '', '-', '--81', '8-1']) expect(checkField(int, [bad]).ok, bad).toBe(false);
    const root = { kind: 'root' as const, label: 'x', answer: [6, 2] as [number, number], step: 0 }, plain = { ...root, answer: [1, 5] as [number, number] };
    expect(checkField(root, ['6', '2']).ok).toBe(true);
    expect(checkField(root, ['3', '8'])).toMatchObject({ ok: false, sameValue: true });
    expect(checkField(root, ['', '72'])).toMatchObject({ ok: false, sameValue: true });
    for (const good of [['', '5'], ['1', '5']]) expect(checkField(plain, good).ok).toBe(true);
    expect(checkField(plain, ['', '']).ok).toBe(false);
    const sci = { kind: 'sci' as const, label: 'x', answer: ['4,5', -3] as [string, number], step: 0 };
    for (const good of [['4,5', '-3'], ['4.5', '−3'], ['4,50', '-3']]) expect(checkField(sci, good).ok).toBe(true);
    expect(checkField(sci, ['45', '-4'])).toMatchObject({ ok: false, sameValue: true });
    expect(checkField(sci, ['4,5', '3'])).toMatchObject({ ok: false, parts: [true, false] });
  });
});

describe('„Sprawdź się” i strony lekcji', () => {
  it('odpowiedzi „Sprawdź się” zgadzają się z krokami, wszystkie równości prawdziwe', () => {
    for (const task of CHECKS) {
      for (const text of allText(task)) checkRelations(text, task.prompt);
      for (const field of task.fields) {
        const results = [...task.steps[field.step]!.text.matchAll(RELATION)].map(([relation]) => calculate(balanced(relation.split(/ [=<>] /).at(-1)!)));
        expect(results.some((value) => equal(value, fieldValue(field))), `${task.prompt}, ${field.label}`).toBe(true);
      }
      const html = renderToStaticMarkup(createElement(CheckTask, { task }));
      expect(html).not.toMatch(/\{\{|\^|undefined/);
    }
  });

  const SOURCES = import.meta.glob<string>('../../src/components/lessons/*.astro', { query: '?raw', import: 'default', eager: true });
  const PAGES = ['PotegaNaturalna', 'IloczynIloraz', 'PotegowaniePotegi', 'PotegowanieIloczynu', 'DzialaniaNaPotegach', 'NotacjaWykladnicza', 'Pierwiastki', 'DzialaniaNaPierwiastkach', 'PotegiPierwiastki', 'PotegiPowtorzenie'];
  it.each(PAGES)('%s: równości w treści strony są prawdziwe', (page) => {
    const text = SOURCES[`../../src/components/lessons/${page}.astro`]!.replaceAll('\\u00A0', '\u00A0').replaceAll('[] = [', '');
    expect(checkRelations(text.replace(/\*\*/g, ''), page)).toBeGreaterThan(5);
    expect(text).not.toMatch(/[–—]|\d: [a-zł\d]/);
  });
});
