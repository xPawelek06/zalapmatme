// Dział „Procenty”. Test liczy odpowiedź sam, z liczb w poleceniu, bez funkcji liczących z src/.
import { describe, expect, it } from 'vitest';
import { generateInputTask } from '../../src/generators';
import { checkField, type InputField, type InputTask } from '../../src/generators/input-task';
import { checks } from '../../src/generators/procenty/procenty';

const TYPES = Array.from({ length: 7 }, (_, i) => [1, 2, 3].map((l) => `procenty-l${i + 1}-${l}`)).flat();
const tasks = (type: string): InputTask[] => Array.from({ length: 1000 }, (_, i) => generateInputTask(type, i + 1));
/** Liczby z polecenia, polskie przecinki: „12,5% z 260” → [12.5, 260]; ułamki {{3/8}} jako dwie liczby. */
const nums = (text: string) => [...text.replace(/\{\{(\d+)\/(\d+)\}\}/g, ' $1 / $2 ').matchAll(/\d+(?:,\d+)?/g)].map((m) => Number(m[0].replace(',', '.')));
const value = (field: InputField): number => field.kind === 'frac' ? field.answer[0] / field.answer[1] : field.kind === 'num' ? field.answer : Number(String(field.answer).replace(',', '.'));
const typed = (field: InputField): string[] => field.kind === 'frac' ? field.answer.map(String) : [String(field.answer)];
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;

describe('procenty', () => {
  it('każde pole przyjmuje własną odpowiedź, liczby są skończone, bez „undefined” i „NaN” w tekstach', () => {
    for (const type of TYPES) for (const task of tasks(type)) {
      const all = [task.prompt, task.hint, ...task.steps.map((s) => s.text)].join(' ');
      expect(all, task.prompt).not.toMatch(/undefined|NaN|Infinity/);
      for (const field of task.fields) {
        expect(Number.isFinite(value(field)), task.prompt).toBe(true);
        expect(checkField(field, typed(field)).ok, `${type}: ${task.prompt}`).toBe(true);
      }
    }
    for (const task of checks) for (const field of task.fields) expect(checkField(field, typed(field)).ok, task.prompt).toBe(true);
  });

  it('wyniki zgodne z niezależnym liczeniem', () => {
    for (const task of TYPES.flatMap(tasks)) {
      const p = task.prompt, n = nums(p), got = value(task.fields[0]!), at = p;
      if (/^Zapisz \d+(,\d+)?% jako ułamek dziesiętny|jako liczbę dziesiętną/.test(p)) expect(near(got, n[0]! / 100), at).toBe(true);
      else if (/^Zapisz \d+% jako ułamek zwykły/.test(p)) { expect(near(got, n[0]! / 100), at).toBe(true); const [a, b] = (task.fields[0] as { answer: [number, number] }).answer; for (let k = 2; k <= a; k++) expect(a % k === 0 && b % k === 0, at).toBe(false); }
      else if (/^Zapisz .* w procentach/.test(p)) expect(near(got, (n.length === 2 ? n[0]! / n[1]! : n[0]!) * 100), at).toBe(true);
      else if (/^Jakim procentem liczby/.test(p)) expect(near(got, n[1]! / n[0]! * 100), at).toBe(true);
      else if (/^Oblicz/.test(p)) expect(near(got, n[0]! * n[1]! / 100), at).toBe(true);
      else if (/pewnej liczby to/.test(p)) expect(near(got, n[1]! / n[0]! * 100), at).toBe(true);
      else if (/^Po obniżce o/.test(p)) expect(near(got, n[1]! / (1 - n[0]! / 100)), at).toBe(true);
      else if (/Najpierw cenę/.test(p)) { const [price, a, b] = n, up = /Najpierw cenę podniesiono/.test(p); expect(near(got, price! * (1 + (up ? a! : -a!) / 100) * (1 + (up ? -b! : b!) / 100)), at).toBe(true); }
      else if (/^(Rower|Gra) kosztował/.test(p)) expect(near(got, n[0]! * (1 + (/podniesiono/.test(p) ? n[1]! : -n[1]!) / 100)), at).toBe(true);
      else if (/^Bilet kosztował/.test(p)) expect(near(got, Math.abs(n[1]! - n[0]!) / n[0]! * 100), at).toBe(true);
      else if (/naklejek/.test(p)) expect(near(got, (n[1]! - n[0]!) / (/więcej naklejek/.test(p) ? n[0]! : n[1]!) * 100), at).toBe(true);
      else if (/W ankiecie/.test(p)) { expect(got, at).toBe(Math.abs(n[1]! - n[0]!)); expect(near(value(task.fields[1]!), Math.abs(n[1]! - n[0]!) / n[0]! * 100), at).toBe(true); }
      else if (/rabat|kieszonkowego|dojeżdża/.test(p)) { const [whole, pct] = /rabat/.test(p) ? [n[0]!, n[1]!] : /kieszonkowego/.test(p) ? [n[0]!, n[1]!] : [n[0]!, n[1]!]; expect(near(got, whole * pct / 100), at).toBe(true); }
      else if (/procent|Jakim procentem/.test(p)) { const [x, y] = /^W klasie|W sadzie|Ala miała/.test(p) ? [n[1]!, n[0]!] : [n[0]!, n[1]!]; expect(near(got, x / y * 100), at).toBe(true); }
      else throw new Error(`Nieznana postać zadania: ${p}`);
    }
  });

  it('wynik w groszach: najwyżej 2 cyfry po przecinku przy złotówkach', () => {
    for (const task of TYPES.flatMap(tasks)) for (const field of task.fields)
      if (field.label.includes('zł')) expect(String(field.answer), task.prompt).toMatch(/^\d+(,\d{1,2})?$/);
  });
});
