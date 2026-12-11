// Lekcja 2 „Ułamki właściwe, niewłaściwe i liczby mieszane”. Wartości liczone w teście z treści zadania
// albo z rysunku, nie przepisywane z pól generatora.
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import { generateInputTask } from '../../src/generators';
import { checkField, type InputTask } from '../../src/generators/input-task';
import { lesson2Check, mixedWords } from '../../src/generators/ulamki-lekcje/wlasciwe-niewlasciwe-mieszane';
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

  it('poziom 1: wybór zgodny z porównaniem licznika i mianownika, rysunek zgodny z liczbą mieszaną', () => {
    let choices = 0, pictures = 0;
    for (const task of tasks('ulamki-l2-1')) {
      const fraction = task.prompt.match(/^Jaki to ułamek: \{\{(\d+)\/(\d+)\}\}\?$/);
      if (fraction) {
        choices++;
        const [n, d] = [Number(fraction[1]), Number(fraction[2])];
        expect(answers(task)).toEqual([n < d ? 'właściwy' : 'niewłaściwy']);
        continue;
      }
      pictures++;
      const svgs = task.picture!.split('<svg').slice(1);
      const parts = count(svgs[0]!, /data-part=/g);
      const wholes = svgs.filter((svg) => count(svg, /data-shaded="1"/g) === parts).length;
      const last = count(svgs.at(-1)!, /data-shaded="1"/g);
      expect(last).toBeGreaterThan(0);
      expect(last).toBeLessThan(parts);
      expect(answers(task)).toEqual([wholes, [last, parts], [wholes, last, parts]]);
    }
    expect(choices).toBeGreaterThan(300);
    expect(pictures).toBeGreaterThan(300);
  });

  it('poziom 2 i 3: zamiany policzone z treści zadania', () => {
    const seen = { toMixed: 0, toImproper: 0, zero: 0, story: 0 };
    for (const task of [...tasks('ulamki-l2-2'), ...tasks('ulamki-l2-3')]) {
      const a = answers(task);
      if (/^Zamień na liczbę mieszaną/.test(task.prompt)) {
        seen.toMixed++;
        const [, n, d] = task.prompt.match(FRACTION)!.map(Number) as [number, number, number];
        const [w, r] = toMixed(n, d);
        expect(a[0]).toBe(w); expect(a[1]).toBe(r);
        if (r === 0) { seen.zero++; expect(a[2]).toBe(w); } else expect(a[2]).toEqual([w, r, d]);
      } else if (/^Zamień na ułamek niewłaściwy/.test(task.prompt)) {
        seen.toImproper++;
        const [, w, r, d] = task.prompt.match(MIXED)!.map(Number) as [number, number, number, number];
        expect(r).toBeLessThan(d);
        let n = r; for (let k = 0; k < w; k++) n += d;
        expect(a).toEqual([n - r, n, [n, d]]);
      } else {
        seen.story++;
        const [, w, r, d] = task.prompt.match(MIXED)!.map(Number) as [number, number, number, number];
        expect(task.prompt).toContain(`Każda pizza ma ${d} `);
        expect(a).toEqual([w * d, w * d + r, [w * d + r, d]]);
      }
    }
    expect(Object.values(seen).every((value) => value > 50)).toBe(true);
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
    expect(answers(lesson2Check)).toEqual([[2, 1, 3], [11, 5]]);
    const html = renderToStaticMarkup(createElement(CheckTask, { task: lesson2Check }));
    expect(count(html, /<input/g)).toBe(5);
    expect(html).toContain('Sprawdź rozwiązanie');
  });
});
