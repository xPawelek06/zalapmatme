// Dział „Wyrażenia algebraiczne”. Wartości liczone osobno: polecenie i odpowiedź zamieniane na działanie JS i liczone dla kilku liczb.
import { describe, expect, it } from 'vitest';
import { algebraContent } from '../../src/data/wyrazenia-tresc';
import { generateInputTask } from '../../src/generators';
import { checkField, checkFields, unreadable, type InputField, type InputTask } from '../../src/generators/input-task';
import { checks } from '../../src/generators/wyrazenia/wyrazenia';
import { unmark } from '../../src/lib/marks';
import { PATTERNS, PATTERNS_2, patternSvg, squaresInColors } from '../../src/lib/patterns';

const TYPES = [1, 2, 3, 4].flatMap((l) => [1, 2, 3].map((k) => `wyrazenia-l${l}-${k}`));
const tasks = (type: string): InputTask[] => Array.from({ length: 1000 }, (_, i) => generateInputTask(type, i + 1));
const POINTS = [{ a: 2, b: 7, c: 5, m: 3, n: 11, x: 5, y: 13, z: 17 }, { a: -3, b: 4, c: 9, m: 19, n: -6, x: 8, y: -9, z: 2 }, { a: 10, b: -1, c: -8, m: -7, n: 4, x: -12, y: 6, z: 23 }];

/** „3x − (2y + 1)” → liczba. Osobno od src/lib/algebra.ts. */
function evaluate(text: string, at: Record<string, number> = {}): number {
  const js = text.replace(/\s/g, '').replace(/−/g, '-').replace(/·/g, '*').replace(/([\da-z)])(?=[a-z(])/g, '$1*').replace(/[a-z]/g, (v) => `(${at[v]})`);
  if (!/^[-+*()\d]+$/.test(js)) throw new Error(`Nie umiem policzyć: ${text}`);
  return Number(new Function(`return ${js}`)()) + 0;
}
const same = (one: string, two: string) => POINTS.every((at) => evaluate(one, at) === evaluate(two, at));
const answer = (field: InputField) => String(field.answer).replace('-', '−');
const number = (text: string) => Number(text.replace('−', '-'));
const ok = (field: InputField, text: string) => checkField(field, [text]).ok;
const expr = (text: string, extra = {}): InputField => ({ kind: 'expr', label: '', answer: text, step: 0, ...extra });
const splitTerms = (text: string) => text.replace(/\s/g, '').match(/[+−]?[^+−]+/g)!.map((s) => s.replace('+', ''));
const letters = (text: string) => text.replace(/[^a-z]/g, '');

describe('pole z wyrażeniem', () => {
  it('uznaje każdy poprawny zapis', () => {
    for (const text of ['7x + 2y − 5', '7x+2y-5', '2y - 5 + 7x', '-5+2Y+7X', '7*x + 2·y – 5', '+7x+2y-5']) expect(ok(expr('7x + 2y − 5'), text), text).toBe(true);
    expect(ok(expr('3ab + a'), '3ba + 1a')).toBe(true);
  });
  it('dobra wartość w złej postaci to nie zwykły błąd', () => {
    for (const text of ['3x + 4x', '7x + 0', '(7x)', '7x + 2 - 2']) expect(checkField(expr('7x'), [text]), text).toMatchObject({ ok: false, sameValue: true });
    const open = expr('7 − x + 3', { open: true });
    expect(ok(open, '10 - x')).toBe(true);
    expect(ok(open, '7-x+3')).toBe(true);
    expect(checkField(open, ['7-(x-3)'])).toMatchObject({ ok: false, sameValue: true });
  });
  it('odrzuca złe i nieczytelne odpowiedzi', () => {
    for (const text of ['', 'x', '7x + 2', '7y', '7x +', '(7x', 'x7', '7x2', '991', '7x)', '++7x', '∞']) expect(checkField(expr('7x'), [text]), text).toEqual({ ok: false, parts: [false], missingDiacritics: false });
  });
});

describe('zadania', () => {
  it('każde pole przyjmuje swoją odpowiedź, a typowa pomyłka jest zła i ma komunikat', () => {
    for (const task of [...TYPES.flatMap(tasks), ...checks]) {
      const all = unmark([task.prompt, task.hint, ...task.steps.map((s) => `${s.label} ${s.text} ${s.line ?? ''}`)].join(' '));
      expect(all).not.toMatch(/\[k\d|[\][|]/);
      if (task.markedPrompt) expect(unmark(task.markedPrompt).replace(/\s/g, ' ')).toBe(task.prompt.replace(/\s/g, ' '));
      expect(all).not.toMatch(/undefined|NaN|\+\s−|−\s−|−\s\+|(?<![\d,])0[a-z]/);
      expect(all.replace(/to 1[a-z]\./g, ''), '1x zamiast x').not.toMatch(/(?<!\d)1[a-z]/);
      for (const field of task.fields) {
        expect(ok(field, answer(field)), task.prompt).toBe(true);
        expect(field.step, task.prompt).toBeLessThan(task.steps.length);
        if (field.kind === 'expr' && field.almost) expect(checkField(field, [field.almost.value]), task.prompt).toMatchObject({ ok: false, note: field.almost.note });
      }
    }
  });

  it('lekcja 1: wartość wyrażenia', () => {
    for (const task of tasks('wyrazenia-l1-1')) {
      const [, text, v, n] = task.prompt.match(/wyrażenia (.+) dla ([a-z]) = (−?\d+)\./)!;
      expect(task.fields[0]!.answer, task.prompt).toBe(evaluate(text!, { [v!]: number(n!) }));
    }
  });

  it('lekcja 1: opis słowny policzony na liczbach', () => {
    const at = { x: 37, y: 11, a: 5, b: 3 };
    const RULES: [RegExp, (k: number, m: number) => number][] = [
      [/^Zapisz liczbę o \d+ większą od \dx/, (k, m) => 37 * m + k], [/^Zapisz liczbę o \d+ mniejszą od \dx/, (k, m) => 37 * m - k],
      [/^Zapisz liczbę o \d+ większą|starszy/, (k) => 37 + k], [/^Zapisz liczbę o \d+ mniejszą|młodszy/, (k) => 37 - k], [/razy większą/, (k) => 37 * k],
      [/^Bilet ulgowy/, (k, m) => 37 * k + 2 * m], [/^Bilet do/, (k, m) => 37 * k + m], [/^Zeszyt/, (k, m) => 37 * k + 11 * m],
      [/^Tomek ma x/, (k, m) => 37 - k * m], [/^Tomek/, (k, m) => k - 37 * m], [/^Mnożysz/, (k, m) => 37 * k + m], [/^Kilogram/, (k) => 37 * k + 11],
      [/taksówki|na start/, (k, m) => k + 37 * m], [/odkłada/, (k, m) => k + 37 * m], [/wydaje/, (k, m) => k - 37 * m],
      [/wysiada/, (k, m) => 37 - k + m], [/^Książka/, (k, m) => k - 37 * m], [/przeczytane/, (k, m) => k + 37 * m],
      [/luzem/, (k, m) => 37 * k + m], [/zgubił/, (k, m) => 37 * k - m], [/i jeszcze/, (k, m) => 37 * k + m], [/mniej niż/, (k, m) => 37 * m - k],
      [/^Sznurek/, (k) => 37 - 2 * k], [/^Deska/, (k, m) => 37 - k - m], [/spadła/, (k) => 37 - k], [/wzrosła/, (k) => 37 + k],
      [/^Drużyna/, () => 3 * 37 + 11], [/^W grze/, (k, m) => 37 * k + 11 * m], [/monet po 5 zł i jedną/, (k, m) => 37 * k + m], [/banknotów/, (k, m) => 37 * k + 11 * m],
      [/kwadratu/, () => 20], [/równobocznego/, () => 15], [/bokach a i b/, () => 16], [/bokach a, a i b/, () => 13], [/sześciokąta/, () => 30], [/bokach a i \d/, (k) => 10 + 2 * k],
    ];
    for (const task of tasks('wyrazenia-l1-2')) {
      // Zapis w ostatnim kroku to odpowiedź, a sumy w krokach zgadzają się ze sobą.
      expect(same(unmark(task.steps.at(-1)!.line!), answer(task.fields[0]!)), task.prompt).toBe(true);
      const [k = 0, m = 0] = [...task.prompt.matchAll(/\d+/g)].map(Number), rule = RULES.find(([pattern]) => pattern.test(task.prompt))!;
      expect(evaluate(answer(task.fields[0]!), at), task.prompt).toBe(rule[1](k, m));
    }
  });

  it('lekcja 1: wzory zgadzają się z liczbą narysowanych rzeczy', () => {
    const count = (svg: string) => svg.match(/data-item/g)!.length;
    expect(new Set([...PATTERNS, ...PATTERNS_2].map(({ id, intro }) => `${id} ${intro}`)).size).toBe(40);
    expect(PATTERNS_2).toHaveLength(PATTERNS.length);
    expect(count(squaresInColors())).toBe(4 + 7 + 10);
    for (const p of [...PATTERNS, ...PATTERNS_2]) {
      for (const n of [1, 2, 3, 4, 7]) expect(count(p.draw(n)), `${p.id}, figura ${n}`).toBe(p.a * n + p.b);
      const items = [...p.draw(3).matchAll(/data-item (.*?) (?:stroke|r)=/g)].map((m) => m[1]);
      expect(new Set(items).size, `${p.id}: jedna rzecz na drugiej`).toBe(count(p.draw(3)));
      expect(patternSvg(p)).not.toContain('NaN');
      expect(Number(patternSvg(p).match(/width="([\d.]+)"/)![1]), p.id).toBeLessThanOrEqual(375);
    }
    for (const task of tasks('wyrazenia-l1-3')) {
      const rule = answer(task.fields[0]!), n = Number(task.prompt.match(/figura numer (\d+)/)![1]);
      for (const k of [1, 2, 3]) expect(evaluate(rule, { n: k }), task.prompt).toBe(count(task.picture!.split(`data-figure="${k}"`)[1]!.split('</g>')[0]!));
      expect(task.fields[1]!.answer).toBe(evaluate(rule, { n }));
    }
  });

  it('lekcja 2: wyrazy, współczynniki i wyrazy podobne', () => {
    for (const task of tasks('wyrazenia-l2-1')) expect(task.fields.map(answer), task.prompt).toEqual(splitTerms(task.prompt.match(/sumy (.+)\.$/)![1]!));
    for (const task of tasks('wyrazenia-l2-2')) {
      const source = task.prompt.match(/sumie (.+)\.$/)![1]!, [first, second, free] = task.fields as [InputField, InputField, InputField];
      expect(same(`${first.label.slice(-1)} · (${answer(first)}) + ${second.label.slice(-1)} · (${answer(second)}) + (${answer(free)})`, source), task.prompt).toBe(true);
    }
    for (const task of tasks('wyrazenia-l2-3')) {
      const [, source, main] = task.prompt.match(/sumie (.+) znajdź dwa wyrazy podobne do (\S+)\. W/)!;
      expect(task.prompt.split('znajdź')[0]).not.toContain('[k');
      expect(splitTerms(source!).slice(1).filter((s) => letters(s) === letters(main!)), task.prompt).toEqual(task.fields.map(answer));
    }
  });

  it('lekcja 4: „nic nie przesuwasz” dokładnie wtedy, gdy zapis się nie zmienia', () => {
    const seen = new Set<string>();
    for (const task of [...['wyrazenia-l4-1', 'wyrazenia-l4-2', 'wyrazenia-l4-3'].flatMap((type) => tasks(type)), checks[3]!]) {
      const at = task.steps.findIndex(({ label }) => label === 'Ustaw podobne obok siebie'), step = task.steps[at]!;
      expect(step.text.includes('nic nie przesuwasz'), task.prompt).toBe(step.line === task.steps[at - 1]!.line);
      seen.add(step.text);
    }
    expect(seen.size).toBe(2);
    expect(checks[3]!.steps.some(({ text }) => text.includes('nic nie przesuwasz'))).toBe(true);
  });

  it('lekcja 2: kolejność wyrazów dowolna, powtórzony wyraz liczy się raz', () => {
    for (const type of ['wyrazenia-l2-1', 'wyrazenia-l2-3']) for (const task of tasks(type).slice(0, 300)) {
      const right = task.fields.map((field) => [answer(field)]);
      expect(checkFields(task, [...right].reverse()).results.every(({ ok: good }) => good), task.prompt).toBe(true);
      const twice = checkFields(task, right.map((value, i) => (i === 1 ? right[0]! : value)));
      expect(twice.results.map(({ ok: good }) => good), task.prompt).toEqual(task.fields.map((_, i) => i !== 1));
      expect([...twice.missing]).toEqual([1]);
    }
    // Zgubiony minus w innym okienku niż „swoje” dalej ma komunikat, a brakuje właśnie −b.
    const result = checkFields(checks[1]!, [['b'], ['4a'], ['6'], ['-1']]);
    expect(result.results[0]!.note).toContain('Zgubiony minus');
    expect([...result.missing]).toEqual([1]);
  });

  it('przypadkowe znaki dostają podpowiedź, a zwykły błąd nie', () => {
    expect(unreadable(checks[0]!, 0, 'ds')).toBe('Nie rozumiem tego zapisu. Użyj cyfr, litery x i znaków działań.');
    expect(unreadable(checks[1]!, 0, 'x')).toBe('Nie rozumiem tego zapisu. Użyj cyfr, liter a i b i znaków działań.');
    expect(unreadable(checks[0]!, 1, 'x')).toContain('cyframi');
    for (const text of ['', '40x', '12x + 40', '52']) expect(unreadable(checks[0]!, 0, text), text).toBeNull();
  });

  it('lekcje 3 i 4: odpowiedź i kroki równe wyrażeniu z polecenia', () => {
    for (const type of TYPES.slice(6)) for (const task of tasks(type)) {
      const source = task.prompt.split(': ')[1]!, result = answer(task.fields.at(-1)!);
      expect(same(answer(task.fields[0]!), source), task.prompt).toBe(true);
      // Każdy zapis po drodze ma tę samą wartość co polecenie.
      for (const { line } of task.steps) if (line) expect(same(unmark(line), source), `${task.prompt} | ${line}`).toBe(true);
      expect(result).not.toContain('(');
      expect(same(result, source), task.prompt).toBe(true);
      const squeeze = (text: string) => text.replace(/\s+/g, ' ');
      expect(task.steps.some(({ line }) => line && squeeze(unmark(line)) === squeeze(result)), task.prompt).toBe(true);
      if (type.includes('l4')) expect(new Set(splitTerms(result).map(letters)).size, task.prompt).toBe(splitTerms(result).length);
      for (const { label, text } of task.steps) {
        if (label === 'Sprawdź na liczbie') for (const part of text.split(/: | i |\. /).filter((s) => / = /.test(s) && !/x/.test(s))) expect(evaluate(part.split(' = ')[0]!), text).toBe(number(part.split(' = ')[1]!));
        if (label === 'Dodaj współczynniki') for (const part of text.slice(0, -1).split('. ')) { const [left, right] = part.split(': ')[1]!.split(' = '); expect(evaluate(left!), text).toBe(number(right!)); }
      }
    }
  });

  it('zadania są różnorodne', () => {
    const least: Record<string, number> = { 'wyrazenia-l1-3': 150, 'wyrazenia-l1-2': 200 };
    for (const type of TYPES) expect(new Set(tasks(type).map(({ prompt }) => prompt)).size, type).toBeGreaterThanOrEqual(least[type] ?? 300);
  });
});

it('zapisy w krokach lekcji 3 i 4 mają tę samą wartość co przykład', () => {
  for (const slug of ['opuszczanie-nawiasow', 'porzadkowanie-wyrazow']) for (const { text, steps, id } of algebraContent[slug]!.sections) {
    // W „7 − (x − 3)” krok drugi pokazuje zapis w połowie, bez +3.
    const source = text[0]!.match(/Przykład: ([^.]+)\./)?.[1];
    if (source && steps) for (const [i, { line }] of steps.entries()) if (!(id === 'minus' && i === 1)) expect(same(unmark(line!), source), `${id}: ${line}`).toBe(true);
  }
  for (const { line } of algebraContent['porzadkowanie-wyrazow']!.biglineSteps!) expect(same(unmark(line!), '3x + 2y + 4x')).toBe(true);
});

it('równości w wyjaśnieniach są prawdziwe', () => {
  let count = 0;
  const lines = Object.values(algebraContent).flatMap((lesson) => [lesson.formal, lesson.bigline, ...(lesson.biglineSteps ?? []).flatMap(({ text, line }) => [text, line ?? '']), ...lesson.sections.flatMap((s) => [...s.text, ...(s.recipe ?? []).map(([, text]) => text), ...(s.steps ?? []).flatMap(({ text, line }) => [text, line ?? '']), ...(s.ways ?? []).flatMap(({ items }) => items), ...(s.after ?? []), s.notice ?? '', s.careful ?? ''])]).map(unmark);
  // Najdłuższy kawałek bez słów po obu stronach znaku „=”: liczby, pojedyncze litery, działania, nawiasy.
  const PIECE = String.raw`(?:(?<![a-zA-Ząćęłńóśźż])(?:\d*(?:ab|[abcmnxyz])|\d+)(?![a-ząćęłńóśźż])|[(−)·+]|[\s\u00A0](?=[(−)·+\d]|[abcmnxyz](?:[\s\u00A0][·+−=]|[.,)]|$)))+`;
  for (const line of lines) for (const [chain] of line.matchAll(new RegExp(`${PIECE}(?: = ${PIECE})+`, 'g'))) {
    const sides = chain.split(' = ').map((s) => s.trim());
    if (/^[a-z]$/.test(sides[0]!)) continue; // „x = 5” podaje wartość, to nie równość do sprawdzenia
    for (const side of sides.slice(1)) { expect(same(sides[0]!, side), `${chain} | ${line}`).toBe(true); count++; }
  }
  expect(count).toBeGreaterThan(18);
});
