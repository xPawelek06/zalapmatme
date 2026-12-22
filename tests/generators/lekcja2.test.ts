// Lekcja 2 „Ułamki właściwe, niewłaściwe i liczby mieszane”. Wartości liczone w teście z treści zadania
// albo z rysunku, nie przepisywane z pól generatora.
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import { generateInputTask } from '../../src/generators';
import { checkField, type InputTask } from '../../src/generators/input-task';
import { lesson2Checks, mixedWords } from '../../src/generators/ulamki-lekcje/wlasciwe-niewlasciwe-mieszane';
import { equalPieces, plural } from '../../src/lib/fraction-words';
import { richText } from '../../src/lib/fraction-pictures';
import CheckTask from '../../src/components/exercise/CheckTask';

const tasks = (type: string) => Array.from({ length: 1000 }, (_, i) => generateInputTask(type, i + 1));
const count = (text: string, pattern: RegExp) => (text.match(pattern) ?? []).length;
const MIXED = /\{\{(\d+) (\d+)\/(\d+)\}\}/;
const FRACTION = /\{\{(\d+)\/(\d+)\}\}/;

/** Liczba mieszana policzona w teście: dzielenie z resztą. */
function toMixed(n: number, d: number): [number, number] { let w = 0; while ((w + 1) * d <= n) w++; return [w, n - w * d]; }

function answers(task: InputTask): unknown[] { return task.fields.map((field) => field.answer); }

describe('lekcja 2: odmiana', () => {
  it('plural i equalPieces', () => {
    const control: [number, string][] = [[1, 'kawałek'], [2, 'kawałki'], [4, 'kawałki'], [5, 'kawałków'], [12, 'kawałków'], [13, 'kawałków'], [22, 'kawałki'], [25, 'kawałków']];
    for (const [n, word] of control) expect(plural(n, 'kawałek', 'kawałki', 'kawałków')).toBe(word);
    expect(equalPieces(4)).toBe('4 równe kawałki');
    expect(equalPieces(8)).toBe('8 równych kawałków');
  });
  it('liczba mieszana słowami', () => {
    expect(mixedWords(2, 3, 4)).toBe('dwa i trzy czwarte');
    expect(mixedWords(1, 1, 3)).toBe('jeden i jedna trzecia');
    expect(mixedWords(3, 5, 8)).toBe('trzy i pięć ósmych');
  });
  it('richText zamienia {{2 3/4}} na liczbę mieszaną', () => {
    expect(richText('{{2 3/4}}')).toContain('class="mx"');
    expect(richText('{{2 3/4}}')).toContain('<span>3</span><span>4</span>');
  });
});

describe('lekcja 2: pola i zadania', () => {
  it('checkField: liczba mieszana i wybór', () => {
    const mixed = { kind: 'mixed' as const, label: 'x', answer: [2, 3, 4] as [number, number, number], step: 0 };
    expect(checkField(mixed, ['2', '3', '4']).ok).toBe(true);
    expect(checkField(mixed, ['2', '3', '11']).parts).toEqual([true, true, false]);
    const choice = { kind: 'choice' as const, label: 'x', options: ['właściwy', 'niewłaściwy'], answer: 'niewłaściwy', step: 0 };
    expect(checkField(choice, ['niewłaściwy']).ok).toBe(true);
    expect(checkField(choice, ['właściwy']).ok).toBe(false);
    expect(checkField(choice, ['']).ok).toBe(false);
  });

  it('poziom 1: właściwy, niewłaściwy albo liczba mieszana, zgodnie z liczbą w poleceniu, także duże liczby', () => {
    const kinds = new Map<string, number>();
    let big = 0;
    for (const task of tasks('ulamki-l2-1')) {
      const match = task.prompt.match(/^Co to za liczba: \{\{(?:(\d+) )?(\d+)\/(\d+)\}\}\?$/);
      expect(match, task.prompt).not.toBeNull();
      const [n, d] = [Number(match![2]), Number(match![3])];
      const kind = match![1] ? 'mieszana' : n < d ? '<' : n === d ? '=' : '>';
      kinds.set(kind, (kinds.get(kind) ?? 0) + 1);
      if (d > 20) big++;
      if (kind === 'mieszana') expect(n, task.prompt).toBeLessThan(d);
      expect(answers(task), task.prompt).toEqual([kind === 'mieszana' ? 'liczba mieszana' : n < d ? 'ułamek właściwy' : 'ułamek niewłaściwy']);
      expect((task.fields[0] as { options: string[] }).options).toHaveLength(3);
    }
    expect([...kinds.values()].every((value) => value > 150)).toBe(true);
    expect(kinds.size).toBe(4);
    expect(big).toBeGreaterThan(300);
  });

  it('poziom 2: zamiany w obie strony, liczone z treści zadania', () => {
    const seen = { toMixed: 0, toImproper: 0 };
    for (const task of tasks('ulamki-l2-2')) {
      const a = answers(task);
      if (/^Zamień na liczbę mieszaną/.test(task.prompt)) {
        seen.toMixed++;
        expect(task.prompt).not.toMatch(/całkowitą/);
        const [, n, d] = task.prompt.match(FRACTION)!.map(Number) as [number, number, number];
        const [w, r] = toMixed(n, d);
        expect(a[0]).toBe(w); expect(a[1]).toBe(r);
        expect(r).toBeGreaterThan(0); // bez wyniku całkowitego
        expect(a[2]).toEqual([w, r, d]);
      } else {
        expect(task.prompt).toMatch(/^Zamień na ułamek niewłaściwy/);
        seen.toImproper++;
        const [, w, r, d] = task.prompt.match(MIXED)!.map(Number) as [number, number, number, number];
        expect(r).toBeLessThan(d);
        let n = r; for (let k = 0; k < w; k++) n += d;
        expect(a).toEqual([[n, d]]); // samo pole na ułamek (Paweł 2026-12-12)
      }
    }
    expect(Object.values(seen).every((value) => value > 50)).toBe(true);
  });

  it('poziom 3: tylko zadania z treścią, liczone krok po kroku z treści', () => {
    const num = (text: string, re: RegExp) => Number(text.match(re)![1]);
    const seen = { eaten: 0, cake: 0, brought: 0 };
    for (const task of tasks('ulamki-l2-3')) {
      const a = answers(task), p = task.prompt;
      if (p.startsWith('Babcia')) {
        seen.cake++;
        const w = num(p, /upiekła (\d+) /), d = num(p, /pokroiła na (\d+) /), e = num(p, /zjedli (\d+) /);
        const q = w * d - e; const [mw, mr] = toMixed(q, d);
        expect(mr).toBeGreaterThan(0); expect(mw).toBeGreaterThan(0);
        expect(a).toEqual([w * d, q, [mw, mr, d]]);
        continue;
      }
      const [, w, r, d] = p.match(MIXED)!.map(Number) as [number, number, number, number];
      expect(p).toContain(`na ${d} `);
      const e = num(p, /(?:zjadł|zjadła) (\d+) /);
      const n = w * d + r;
      expect(e).toBeLessThan(n);
      if (p.includes('przyniosła')) {
        seen.brought++;
        const b = p.includes('jedną całą pizzę') ? 1 : 2;
        const f = n - e + b * d; const [mw, mr] = toMixed(f, d);
        expect(mr).toBeGreaterThan(0);
        expect(a).toEqual([n, n - e, f, [mw, mr, d]]);
      } else {
        seen.eaten++;
        expect(a).toEqual([n, n - e, [n - e, d]]);
      }
    }
    expect(Object.values(seen).every((value) => value > 200)).toBe(true);
  });

  it('liczby mieszane w treści zadań mają nieskracalną część ułamkową (skracanie dopiero w lekcji 4)', () => {
    const g = (x: number, y: number): number => (y === 0 ? x : g(y, x % y));
    for (const task of [...tasks('ulamki-l2-2'), ...tasks('ulamki-l2-3')]) {
      const m = task.prompt.match(MIXED);
      if (m) expect(g(Number(m[2]), Number(m[3]))).toBe(1);
    }
  });

  it('polszczyzna w zadaniach z treścią: odmiana kawałków, ciast i rodzaj czasownika', () => {
    for (const task of tasks('ulamki-l2-3')) {
      const text = [task.prompt, task.hint, ...task.steps.map((step) => step.text)].join(' ');
      expect(text).not.toMatch(/(^|[^\d])[234] kawałków|(^|[^\d])1 kawałki|(^|[^\d])([5-9]|1[0-9]) kawałki|(^|[^\d])[234] ciast[^a]|(^|[^\d])[5-9] ciasta/);
      if (/^(Ola|Zosia|Kasia) /.test(task.prompt)) expect(task.prompt).not.toContain('zjadł ');
      if (/^(Tomek|Kuba|Bartek) /.test(task.prompt)) expect(task.prompt).not.toContain('zjadła');
    }
  });

  it('każde zadanie: kroki, podpowiedź, poprawne odpowiedzi przechodzą, bez undefined i NaN', () => {
    for (const type of ['ulamki-l2-1', 'ulamki-l2-2', 'ulamki-l2-3']) {
      const prompts = new Set<string>();
      for (const task of tasks(type)) {
        prompts.add(task.prompt);
        const text = JSON.stringify(task);
        expect(text).not.toMatch(/undefined|NaN/);
        expect(task.steps.length).toBeGreaterThan(0);
        expect(task.fields.every((field) => field.step < task.steps.length)).toBe(true);
        for (const field of task.fields) {
          const values = Array.isArray(field.answer) ? field.answer.map(String) : [String(field.answer)];
          expect(checkField(field, values).ok).toBe(true);
        }
        expect(task.prompt + task.hint).not.toMatch(/ [234] równych kawałków| [234] kawałków/);
      }
      expect(prompts.size).toBeGreaterThan(30);
    }
  });

  it('Sprawdź się: 7/3 = 2 1/3, 2 1/5 = 11/5, render z polami', () => {
    expect(lesson2Checks.map(answers)).toEqual([[[2, 1, 3]], [[11, 5]]]);
    const html = lesson2Checks.map((task) => renderToStaticMarkup(createElement(CheckTask, { task }))).join('');
    expect(count(html, /<input/g)).toBe(5);
    expect(html).toContain('Sprawdź rozwiązanie');
  });
});
